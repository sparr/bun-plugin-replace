import { type BunPlugin } from "bun";
import { replaceInFileSync, type ReplaceInFileConfig } from "replace-in-file";

type ReplaceConfig = Omit<ReplaceInFileConfig, "files">

export function pluginReplace(config: ReplaceConfig): BunPlugin {
  return {
    name: "replace",
    setup(build) {
      build.onEnd((result) => {
        if (result.success) {
          let files = [];
          for (const output of result.outputs) {
            files.push(output.path);
          }
          let newConfig: ReplaceInFileConfig = Object.assign({files:files},config) as ReplaceInFileConfig;
          replaceInFileSync(newConfig);
        }
      });
    },
  };
}

export default pluginReplace;
