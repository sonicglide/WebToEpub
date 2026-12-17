# WebToEpub for Firefox

This fork of [WebToEpub by David Teviotdale and contributors](https://github.com/dteviot/WebToEpub) converts web novels and other supported web pages into local EPUB files. It retains the original site parsers, including those for Baka-Tsuki, Archive of Our Own, and Royal Road. Site compatibility can change as websites update.

> [!NOTE]
> **AI-assisted development.** Most of the changes in this fork were developed with OpenAI Codex under sonicglide’s direction. This build may contain bugs. If this build does not work for you, use the [original WebToEpub project](https://github.com/dteviot/WebToEpub) or try [another WebToEpub fork](https://github.com/dteviot/WebToEpub/forks).

## Literotica

This fork fixes WebToEpub’s Literotica parser so it can detect series and export multi-page chapters and standalone stories in full.

- Open a series listing or any page of a chapter to discover the series and its chapters automatically.
- Each chapter appears once in the EPUB. When the source spans multiple web pages, WebToEpub combines them in reading order.
- A standalone story exports as one EPUB chapter, including all its pages even when you start on a later page.

Open WebToEpub from Firefox's extensions menu, review the chapter selection, and select **Pack EPUB**. Firefox saves the resulting file through its download manager. The source pages must be reachable to complete the export.

## Supported Sites

See the [Supported Sites list maintained by the original WebToEpub project](https://github.com/dteviot/WebToEpub#supported-sites) for the latest upstream information. This fork includes the site parsers from the upstream version it is based on, plus the Literotica fixes described above. New or updated upstream parsers may or may not be merged into this fork. If a change is merged, it becomes available in the next published build.

## Installation

Download **WebToEpub-Firefox.zip** from the **Assets** section of the [latest developer build](https://github.com/sonicglide/WebToEpub/releases/tag/developer-build). GitHub Actions updates this pre-release from the `ExperimentalTabMode` branch. The ZIP contains the unsigned Firefox add-on for temporary testing.

### Firefox Desktop

Use Firefox 140 or newer on Linux, Windows, or macOS. The same ZIP and steps apply on all three platforms.

1. Open `about:debugging#/runtime/this-firefox` in Firefox.
2. Select **Load Temporary Add-on** and open the downloaded ZIP directly without extracting it.
3. Open the story or chapter in a Firefox tab, then launch WebToEpub from the extensions menu.
4. Load the ZIP again after restarting Firefox if you want to continue testing.

![Loading a temporary add-on in Firefox](doc/FirefoxLoadFromSource.png)

### Firefox for Android

Use Firefox 142 or newer on the phone. The temporary installation uses a computer and a USB data cable.

#### Set up the computer

Install a current [Node.js LTS release](https://nodejs.org/en/download) for `npx`. For `adb`, use one of the options below or download [Android SDK Platform-Tools](https://developer.android.com/tools/releases/platform-tools) for your operating system and add the extracted `platform-tools` directory to your PATH.

| Computer | Platform-Tools setup |
| --- | --- |
| Fedora | Run `sudo dnf install android-tools unzip`. |
| Debian or Ubuntu | Run `sudo apt install adb unzip`. On Ubuntu, see the [Android device setup guide](https://developer.android.com/studio/run/device#setting-up) if `adb` reports a USB permissions error. |
| Arch Linux | Run `sudo pacman -S android-tools unzip`. |
| Other Linux distributions | Install `adb` and `unzip` with your distribution's package manager or use Google's Platform-Tools download for `adb`. |
| macOS | If you use Homebrew, run `brew install --cask android-platform-tools`. Otherwise, use Google's macOS download. |
| Windows | Use Google's Windows download. If Windows does not recognize the phone, check whether you need an [OEM USB driver](https://developer.android.com/studio/run/oem-usb). |

#### Connect the phone

1. Enable **USB debugging** in Android's developer options and **Remote debugging via USB** in Firefox's advanced settings.
2. Connect and unlock the phone, approve the computer's debugging prompt, then run `adb devices`. Continue when the device shows the status `device`. If it shows `unauthorized`, check the phone for the prompt and run the command again.
3. Keep only the phone you want to test connected over USB. The commands below use `adb -d get-serialno` to select that phone automatically. If two phones are connected over USB, disconnect the other one and try again.

#### Extract the ZIP once

Open a terminal in the folder containing **WebToEpub-Firefox.zip**. Use the command for your computer.

**Linux and macOS**

```sh
unzip WebToEpub-Firefox.zip -d webtoepub-test
```

**Windows PowerShell**

```powershell
Expand-Archive -LiteralPath 'WebToEpub-Firefox.zip' -DestinationPath 'webtoepub-test'
```

This creates the `webtoepub-test` folder next to the ZIP. Keep that folder if you want to test the same download again. If you download a newer ZIP, rename the old folder to something like `webtoepub-test-old` before extracting the new ZIP. This keeps files from different builds from mixing.

#### Start the temporary add-on over USB

Run the block for your computer from the same directory. The package name `org.mozilla.firefox` selects the regular Firefox app on Android.

**Linux and macOS**

```sh
if device_serial=$(adb -d get-serialno) && [ -n "$device_serial" ] && [ "$device_serial" != unknown ]; then
    npx web-ext@10.10.0 run --target=firefox-android --android-device="$device_serial" --firefox-apk=org.mozilla.firefox --source-dir=webtoepub-test
else
    printf '%s\n' 'Connect and authorize one Android phone over USB, then try again.'
fi
```

**Windows PowerShell**

```powershell
$deviceSerial = adb -d get-serialno
if ($LASTEXITCODE -eq 0 -and $deviceSerial -and $deviceSerial -ne 'unknown') {
    npx.cmd web-ext@10.10.0 run --target=firefox-android --android-device="$deviceSerial" --firefox-apk=org.mozilla.firefox --source-dir=webtoepub-test
} else {
    Write-Host 'Connect and authorize one Android phone over USB, then try again.'
}
```

Accept the Firefox debugging prompt if shown. Keep the terminal open while testing and press Ctrl+C when finished. To test the same download again after restarting Firefox, run only the start block. A permanent installation in regular Firefox requires a Mozilla-signed build.

## Build and test locally

```sh
git clone https://github.com/sonicglide/WebToEpub.git
cd WebToEpub
npm install
npm run lint
npm test
```

Use Node.js 18.20.8 to reproduce the current packaging workflow. `npm run lint` builds and checks the extension. The Firefox XPI is written to `eslint/`. `npm test` serves the browser-based QUnit suite.

Report fork-specific issues in [sonicglide/WebToEpub](https://github.com/sonicglide/WebToEpub/issues).

## Upstream updates

The [Propose upstream updates workflow](https://github.com/sonicglide/WebToEpub/actions/workflows/UpstreamProposal.yml) checks the original project's `ExperimentalTabMode` branch on Mondays at 07:23 UTC. You can also start it from the Actions tab. When there are new upstream commits and they merge cleanly, the workflow opens or updates a draft pull request in this fork and runs the build and ESLint on the proposed changes. Merge the proposal manually after review.

Creating draft proposals requires **Allow GitHub Actions to create and approve pull requests** in the fork's **Settings → Actions → General → Workflow permissions**. The workflow uses this permission to create proposals. Merge conflicts and changes to workflow files are reported in the workflow run summary for manual review.

### Credits

<details>
  <summary>Contributors</summary>
  <ul>
    <li>AgatZan (Parser for ficbook.net)</li>
    <li>Alen Toma (css styling)</li>
    <li>alethiophile</li>
    <li>Anartigone</li>
    <li>ARYAN-9099</li>
    <li>Ash-Cozey</li>
    <li>Asif Mahmood</li>
    <li>Aurimas Niekis</li>
    <li>baalthasar</li>
    <li>Bartuzen</li>
    <li>basitcodeenv</li>
    <li>beebutler</li>
    <li>bendur</li>
    <li>cabbey (parser for Shrine Comics)</li>
    <li>Cavad (Patreon title fallback and Royal Road chapter list fixes)</li>
    <li>courli79</li>
    <li>crn0</li>
    <li>crybx</li>
    <li>Darthagnon</li>
    <li>David Siewert</li>
    <li>Dimava</li>
    <li>dreamer2908</li>
    <li>fnx4</li>
    <li>Fox6935</li>
    <li>GallusMax (Parser for German Project Gutenberg)</li>
    <li>gamebeaker (additional metadata, Library)</li>
    <li>Hogesyx</li>
    <li>ImmortalDreamer</li>
    <li>Jemeni11</li>
    <li>jhvanriper-rgb</li>
    <li>JimmXinu</li>
    <li>Joel Sunil</li>
    <li>jurassicplayer</li>
    <li>Justin Mott</li>
    <li>kerimmkirac</li>
    <li>Kiradien</li>
    <li>KitKat31337 (TWKAN paragraph markup fix)</li>
    <li>Kondeeza</li>
    <li>ktrin</li>
    <li>kuwoyuki</li>
    <li>Lej77</li>
    <li>Leone Jacob Sunil (ImLJS)</li>
    <li>luoojason</li>
    <li>ltmerletti</li>
    <li>ltsKbrc</li>
    <li>LucasFreitaslpf1</li>
    <li>maforn</li>
    <li>Markus Vieth (Firefox port)</li>
    <li>MarTeezy</li>
    <li>Mathnerd314</li>
    <li>Matthew Song</li>
    <li>MD Shabrez</li>
    <li>mddanish00</li>
    <li>meowmereo</li>
    <li>meson1271 (Parser for jadescrolls.com and sakuraze.vercel.app)</li>
    <li>Michael Fox (Belldandu)</li>
    <li>MineRobber9000 (Parser for konkon.ink and kuupress.com)</li>
    <li>minhngoc25a</li>
    <li>mobedoor</li>
    <li>Naheulf</li>
    <li>NamTH</li>
    <li>nandakishore2009 (Parsers for madnovel.com, www.panda-novel.com)</li>
    <li>nitramkh</li>
    <li>nothing0074</li>
    <li>nozwock</li>
    <li>Oleksii Taranenko</li>
    <li>Ori Avtalion</li>
    <li>patiorjunrick</li>
    <li>pavan3999</li>
    <li>perishableloc</li>
    <li>Peter Kaufman</li>
    <li>phazei</li>
    <li>possibletoactual (Royal Road redesign fix)</li>
    <li>praschke</li>
    <li>professor1237</li>
    <li>rijff24 (NovelFull and Firefox source-loading fixes, assisted by Codex)</li>
    <li>rizkiv1</li>
    <li>s4daharu</li>
    <li>sakthi719</li>
    <li>senia-psm</li>
    <li>Sergii Pravdzivyi</li>
    <li>Sickan90</li>
    <li>snnsnn</li>
    <li>Synteresis</li>
    <li>thanhlouis</li>
    <li>Tom Goetz</li>
    <li>toshiya44</li>
    <li>Tyderion</li>
    <li>typhoon71</li>
    <li>Varun Patkar</li>
    <li>X-Xadro</li>
    <li>X2E4VXpZKv</li>
    <li>xRahul</li>
    <li>Yash Raj (Parser for novelping.com)</li>
    <li>Yoanhg421</li>
    <li>Yomafil</li>
  </ul>
</details>



<!-- LICENSE -->

## License

Licensed under GPLv3. See [LICENSE.md](LICENSE.md) for more information.

WebToEpub uses the following libraries:

- zip.js library v2.7.57: https://github.com/gildas-lormeau/zip.js, licensed under BSD 3-Clause.
- quint: http://qunitjs.com/, licensed under MIT license.
