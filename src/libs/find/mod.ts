import { existsSync } from "node:fs";
import path from "node:path";

export function find(file: string, target: string) {
  /**
   * If we are in an execution file
   */
  if (/\.(m)?js(x)?$/.test(file)) {
    /**
     * Find target but as .js
     */
    const cousin = path.join(path.dirname(target), `${path.basename(target, path.extname(target))}${path.extname(target).replaceAll("ts", "js")}`)

    /**
     * If the modified target is found, rewrite path and extension (.*ts* -> .*js*)
     */
    if (existsSync(cousin))
      return cousin

    /**
     * If the original target is found, rewrite only the path (probably a .json import)
     */
    if (existsSync(target))
      return target

    /**
     * If the target is not found, do not touch (probably a library import)
     */
    return
  }

  /**
   * If we are in a declaration file
   */
  if (/\.d\.(m)?ts(x)?$/.test(file)) {
    /**
     * Find target but as .d.ts
     */
    const cousin = path.join(path.dirname(target), `${path.basename(target, path.extname(target))}.d${path.extname(target)}`)

    /**
     * If the modified target is found, rewrite the path and the extension (.*ts* -> *.d.ts*)
     */
    if (existsSync(cousin))
      return cousin

    /**
     * If the original target is found, rewrite only the path (probably a .json import)
     */
    if (existsSync(target))
      return target

    /**
     * If the target is not found, do not touch (probably a library import)
     */
    return
  }

  /**
   * Do not touch (we don't know that file type)
   */
  return
}