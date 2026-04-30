import { LayoutD } from "../components/LayoutTemplates";
import { Slide } from "../components/Slide";
import { Title } from "../components/Title";
import { coreCopy } from "./content";

export function Slide09AIRole() {
  return (
    <Slide variant="technical">
      <LayoutD
        heading={<Title title="Two AI layers, one grounded decision." />}
        left={
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Layer</th>
                  <th>Role</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>LightGBM prototype</td>
                  <td>Forecasts p50 expected demand from structured features.</td>
                </tr>
                <tr>
                  <td>Residual bands</td>
                  <td>Generates p10/p90 uncertainty range.</td>
                </tr>
                <tr>
                  <td>Cost optimizer</td>
                  <td>Converts demand uncertainty into prep quantity decisions.</td>
                </tr>
                <tr>
                  <td>Gemini</td>
                  <td>Explains recommendations and parses manager notes.</td>
                </tr>
                <tr>
                  <td>Human approval</td>
                  <td>Approves, edits, or rejects with audit accountability.</td>
                </tr>
              </tbody>
            </table>
          </div>
        }
        right={
          <article className="card stack-md card-accent">
            <h3>Grounding rule</h3>
            <p>{coreCopy.caution}</p>
          </article>
        }
      />
    </Slide>
  );
}
