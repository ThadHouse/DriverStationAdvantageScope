#:property PublishAot=false

using System.Diagnostics;
using System.IO.Compression;
using System.Net.Http.Json;
using System.Security.Cryptography;
using System.Text;
using System.Text.Json;
using System.Text.RegularExpressions;
using System.Xml.Linq;

const string Project = "DriverStationAdvantageScope.csproj";

try
{
    using var github = new HttpClient
    {
        BaseAddress = new Uri("https://api.github.com/repos/Mechanical-Advantage/AdvantageScope/")
    };
    github.DefaultRequestHeaders.UserAgent.ParseAdd("DriverStationAdvantageScope");

    var (tag, asset) = await FindReleaseAsync(github);
    var version = PackageVersion(tag);
    Console.WriteLine($"Downloading {asset.Name}...");
    var zip = await github.GetByteArrayAsync(asset.BrowserDownloadUrl);
    var digest = "sha256:" + Convert.ToHexStringLower(SHA256.HashData(zip));
    if (digest != asset.Digest)
        throw new InvalidDataException("The DS zip does not match the SHA-256 digest published by GitHub.");

    github.DefaultRequestHeaders.Accept.ParseAdd("application/vnd.github.sha");
    var commit = (await github.GetStringAsync($"commits/{tag}")).Trim();
    await InstallAsync(zip, version, commit);
    Console.WriteLine($"Updated AdvantageScope Lite DS to {version} ({commit}).");
    return 0;
}
catch (Exception ex)
{
    Console.Error.WriteLine($"Update failed: {ex.Message}");
    return 1;
}

static async Task<(string Tag, Asset Asset)> FindReleaseAsync(HttpClient github)
{
    // The latest stable release may not include Lite DS. Include published prereleases.
    var json = new JsonSerializerOptions { PropertyNamingPolicy = JsonNamingPolicy.SnakeCaseLower };
    for (int page = 1; ; page++)
    {
        var releases = await github.GetFromJsonAsync<Release[]>($"releases?per_page=30&page={page}", json);
        if (releases is not { Length: > 0 })
            throw new InvalidOperationException("No published AdvantageScope Lite DS zip found.");

        foreach (var release in releases.Where(r => !r.Draft).OrderByDescending(r => r.PublishedAt))
        {
            var asset = release.Assets.FirstOrDefault(a => a.Name == $"advantagescope-lite-ds-{release.TagName}.zip");
            if (asset != null)
                return (release.TagName, asset);
        }
    }
}

static string PackageVersion(string tag)
{
    // v27.0.0-beta-2 and v2027.0.0-beta-2 both map to 2027.0.0-beta-2.
    var match = Regex.Match(tag, @"^v(?:20)?([0-9]{2}\.[0-9]+\.[0-9]+(?:-[A-Za-z0-9.-]+)?)$");
    if (!match.Success)
        throw new InvalidDataException($"Unexpected AdvantageScope release tag: {tag}");
    return "20" + match.Groups[1].Value;
}

static async Task InstallAsync(byte[] zip, string version, string commit)
{
    // Stage on the same volume so the complete directory can be renamed into place.
    var staged = Path.Combine("obj", $"wwwroot-{Guid.NewGuid():N}");
    var previous = staged + ".previous";
    try
    {
        ZipFile.ExtractToDirectory(new MemoryStream(zip), staged);
        if (!File.Exists(Path.Combine(staged, "index.html")))
            throw new InvalidDataException("The DS zip is missing index.html at its root.");

        var original = File.ReadAllBytes(Project);
        try
        {
            await UpdateProjectAsync(version, commit);
            if (Directory.Exists("wwwroot"))
                Directory.Move("wwwroot", previous);
            Directory.Move(staged, "wwwroot");
        }
        catch
        {
            File.WriteAllBytes(Project, original);
            if (Directory.Exists(previous))
                Directory.Move(previous, "wwwroot");
            throw;
        }

        if (Directory.Exists(previous))
            Directory.Delete(previous, recursive: true);
    }
    finally
    {
        if (Directory.Exists(staged))
            Directory.Delete(staged, recursive: true);
    }
}

static async Task UpdateProjectAsync(string version, string commit)
{
    using var update = Process.Start("dotnet", $"package update --project {Project}")!;
    await update.WaitForExitAsync();
    // NuGet returns 2 when all packages are already up to date.
    if (update.ExitCode is not (0 or 2))
        throw new InvalidOperationException($"dotnet package update exited with code {update.ExitCode}.");

    // Load after NuGet has written any dependency changes.
    var project = XDocument.Load(Project, LoadOptions.PreserveWhitespace);
    var properties = project.Root!.Elements("PropertyGroup");
    properties.Elements("Version").Single().Value = version;
    properties.Elements("RepositoryCommit").Single().Value = commit;
    File.WriteAllText(Project, project.ToString(SaveOptions.DisableFormatting), Encoding.UTF8);
}

record Release(string TagName, bool Draft, DateTimeOffset? PublishedAt, Asset[] Assets);
record Asset(string Name, string BrowserDownloadUrl, string? Digest);
