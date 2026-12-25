# DriverStationAdvantageScope

This library embeds AdvantageScope Lite DS for the FIRST Driver Station.

## Update AdvantageScope

With the .NET 10 SDK or later, run this from the repository root.

```sh
dotnet run
```

**This replaces everything in `wwwroot`, including untracked files.** The updater
downloads the newest published AdvantageScope release with a Lite DS zip,
including prereleases. It verifies the zip against GitHub's SHA-256 digest,
runs `dotnet package update`, and updates the upstream commit and package version.
The package uses a four-digit year, so `v27.0.0-beta-2` becomes `2027.0.0-beta-2`.

Run `dotnet pack -c Release` to build the NuGet package from the current files.

## CI and publishing

Pull requests and pushes to `main` or any tag build the Release package and
upload the `.nupkg` as a GitHub Actions artifact.

Pushing a tag to `wpilibsuite/DriverStationAdvantageScope` also publishes that
package to WPILib's `wpilib-nuget-development-local` Artifactory repository.
Check the version in `DriverStationAdvantageScope.csproj` before tagging.
The tag triggers publishing and the project file sets the package version.
