// Resolve a graph request's scoped sources when the shared runner admits it.
import {
  RdfGraphRunner,
  type RdfInference,
  type RdfOperation,
} from "../../../shared/rdf/runtime.ts"
import { checkGraphTarget, type GraphTarget, readGraphSources } from "./graph-sources.ts"

interface GraphRequest {
  target: { files?: string[]; subdirectory?: string }
  file: string
  dataFiles: string[]
  inference: RdfInference
}

export class ScopedGraphs {
  private readonly runner = new RdfGraphRunner()

  run(operation: RdfOperation, request: GraphRequest, resolveTarget: () => GraphTarget) {
    return this.runner.run(operation, request.inference, () => {
      checkGraphTarget(request.target)
      return readGraphSources(resolveTarget(), operation, request.file, request.dataFiles)
    })
  }

  close(): Promise<void> {
    return this.runner.close()
  }
}
