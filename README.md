<p align="center">
  <img src="docs/mesh-code-4.webp" width="300" alt="RuForma Studio — white F with the red crab mascot, Mesh Code 4.0">
</p>

<p align="center">
  <a href="https://github.com/imnotnathan99-dev/RuForma-Studio/actions/runs/52221384658/artifacts/18022316371"><img src="docs/download-windows.svg" width="368" alt="Download for Windows — x64   /   v1.0.13   /   ZIP"></a>
</p>

<p align="center">
  <a href="https://github.com/imnotnathan99-dev/RuForma-Studio/releases/latest/download/RuForma-Studio-Standalone.apk"><img src="docs/download-android.svg" width="220" alt="Android — ARM 32 + 64   /   APK"></a>
  <img src="docs/download-ios.svg" width="220" alt="iPhone &amp; iPad — In progress">
</p>

<p align="center">
  <a href="https://github.com/imnotnathan99-dev/RuForma-Studio/releases"><strong>All releases</strong></a> &nbsp; · &nbsp;
  <a href="#connect-an-ai-assistant">Connect AI</a> &nbsp; · &nbsp;
  <a href="https://discord.gg/RjJZKQFVKd">Discord</a>
</p>

**Android** downloads the standalone APK. You can keep Real installed.

**Updating RuForma from 1.0.27 or earlier?** Use the in-app updater or [download the original package](https://github.com/imnotnathan99-dev/RuForma-Studio/releases/latest/download/RuForma-Studio.apk) to keep your local projects. The standalone app has separate storage.

**Windows** v1.0.13 requires GitHub sign-in. Download the ZIP before March 28, 2027 and extract it to find the EXE. **iOS** is in progress.

# RuForma Studio

RuForma Studio lets you build 3D models on your phone or PC, animate them on a timeline and export them for use in other editors. Work by hand or invite an AI assistant into the same scene through the Model Context Protocol (MCP).

[![Red dragon with ivory horns in the Building workspace, with individual spine parts listed in Explorer](docs/screenshots/dragon.webp)](docs/screenshots/dragon.webp)

## Start a project on Android

1. [Install the standalone APK](https://github.com/imnotnathan99-dev/RuForma-Studio/releases/latest/download/RuForma-Studio-Standalone.apk). The same APK supports 32-bit and 64-bit ARM Android devices. Connect to the internet at launch for the version check.
2. Choose **Empty scene** to start from scratch or **Dummy scene** to try character tools. Pick **Auto** if you're unsure which scripting language to use.
3. Select a part in **Explorer** and edit it in **Properties**. Use **Texturix** for surfaces and **Animate** for motion.
4. Save the project to keep editing it. Use **Download** to export a model. Choose **GLB** for detailed meshes or **RBXM** for Roblox Studio.

## Inside the editor

### Animation timeline

The T. rex below has separate tracks for the jaw and chest. Move the playhead to inspect a pose, then adjust the keyframes to change the timing of the bite.

[![T. rex animation with the Mandible and Thorax tracks visible on an eight-second timeline](docs/screenshots/rex.webp)](docs/screenshots/rex.webp)

### Character workspace

Start with the dummy to try moving and rotating a character. Collapse either side panel when you need more room in the viewport.

[![Orange test dummy framed by Properties and Explorer in the mobile editor](docs/screenshots/dummy.webp)](docs/screenshots/dummy.webp)

## Connect an AI assistant

[![Claude and ChatGPT shown as named orange and teal cubes in the same scene](docs/screenshots/mcp.webp)](docs/screenshots/mcp.webp)

1. Open **AI** and choose the built-in server or [deploy your own Cloudflare Worker](https://github.com/imnotnathan99-dev/RuForma-Studio/tree/app-build-1.0.13/mcp).
2. Select **Copy link** and add the private URL to your assistant’s MCP settings. Approve the connection in RuForma Studio.
3. Ask the assistant to inspect the scene before making changes. For example, try this in an empty project.

> Build a red sports car with four separate wheels. Keep it under 20,000 triangles. Check the model for floating parts and holes, then show me the front and side views.

Keep your MCP link private. If you share it accidentally, choose **New link** and reconnect your assistant. If Python fails at startup, ask the assistant to use the native `build` tool.

## Project links

[Report a bug](https://github.com/imnotnathan99-dev/RuForma-Studio/issues) · [Android build source](https://github.com/imnotnathan99-dev/RuForma-Studio/tree/app-build-1.0.13) · [GNU GPL v3](LICENSE)
