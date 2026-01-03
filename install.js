module.exports = {
  run: [
    // Edit this step to customize the git repository to use
    {
      method: "shell.run",
      params: {
        message: [
          "git clone https://huggingface.co/spaces/walidadebayo/text-to-speech-clone app",
        ]
      }
    },
    {
      method: "shell.run",
      params: {
        venv: "app/env",                // Edit this to customize the venv folder path
        path: "app",                // Edit this to customize the path to start the shell from
        message: [
          //"uv pip install huggingface_hub==0.20.3",
          // "uv pip install edge_tts==7.1.0",
          "uv pip install edge_tts",
          "uv pip install gradio==5.23",
          // "uv pip install requests",
          "uv pip install spaces",
        ]
      }
    },
    {
      method: "fs.copy",
      params: {
        src: "app.py",
        dest: "app\\app.py",
      }
    },
    {
      method: "script.start",
      params: {
        uri: "start.js",
        params: {
          venv: "app/env",
          path: "app",
        }
      }
    },	
  ]
}
