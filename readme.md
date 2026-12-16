# WebToEpub for Firefox

This fork of [WebToEpub by David Teviotdale and contributors](https://github.com/dteviot/WebToEpub) converts web novels and other supported web pages into local EPUB files. It retains the original site parsers, including those for Baka-Tsuki, Archive of Our Own, and Royal Road. Site compatibility can change as websites update.

## Literotica

- Open a series listing or any page of a chapter to discover the series and its chapters automatically.
- Each chapter appears once in the EPUB. When the source spans multiple web pages, WebToEpub combines them in reading order.
- A standalone story exports as one EPUB chapter, including all its pages even when you start on a later page.

Open WebToEpub from Firefox's extensions menu, review the chapter selection, and select **Pack EPUB**. Firefox saves the resulting file through its download manager. The source pages must be reachable to complete the export.

## Installation

Download **WebToEpub-Firefox.zip** from the **Assets** section of the [latest developer build](https://github.com/sonicglide/WebToEpub/releases/tag/developer-build). GitHub Actions updates this pre-release from the `ExperimentalTabMode` branch. The ZIP contains the unsigned Firefox add-on for temporary testing.

### Firefox Desktop

Requires Firefox 140 or newer.

1. Open `about:debugging#/runtime/this-firefox` in Firefox.
2. Select **Load Temporary Add-on** and open the downloaded ZIP directly without extracting it.
3. Load the ZIP again after restarting Firefox if you want to continue testing.

![Loading a temporary add-on in Firefox](doc/FirefoxLoadFromSource.png)

### Firefox for Android

Requires Firefox 142 or newer. This procedure uses a computer and a USB data cable.

1. Install [Android SDK Platform-Tools](https://developer.android.com/tools/releases/platform-tools) and a current Node.js version on the computer. Make sure `adb` and `npx` are on your path.
2. Enable **USB debugging** in Android's developer options and **Remote debugging via USB** in Firefox's advanced settings.
3. Connect the phone, unlock it, and approve the computer's debugging prompt.
4. From the directory containing the ZIP, extract it to a new folder and run the commands below. If multiple devices are connected, replace `$(adb -d get-serialno)` with the intended device serial from `adb devices`.

   ```sh
   unzip WebToEpub-Firefox.zip -d webtoepub-test
   adb devices
   npx web-ext@10.10.0 run --target=firefox-android --android-device="$(adb -d get-serialno)" --firefox-apk=org.mozilla.firefox --source-dir=webtoepub-test
   ```

5. Accept the Firefox debugging prompt if shown. Keep the terminal open while testing and press Ctrl+C when finished.

A permanent installation in regular Firefox requires a Mozilla-signed build.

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
