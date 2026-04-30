import { LayoutB } from "../components/LayoutTemplates";
import { Slide } from "../components/Slide";
import { Title } from "../components/Title";
import { competitorRows } from "./content";

export function Slide03ExistingTools() {
  return (
    <Slide source="Public product pages: Apicbase, MarketMan, xtraCHEF, Lightspeed, FlexiBake, BakeSmart, Cybake">
      <LayoutB
        heading={<Title title="Existing tools track operations. They do not decide tomorrow's bake." />}
        body={
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Category</th>
                  <th>Strength</th>
                  <th>Gap</th>
                </tr>
              </thead>
              <tbody>
                {competitorRows.map((row) => (
                  <tr key={row.category}>
                    <td>{row.category}</td>
                    <td>{row.strength}</td>
                    <td>{row.gap}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        }
      />
    </Slide>
  );
}
