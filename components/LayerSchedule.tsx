// The layer schedule table that keys to the numbered cross-section drawing.
// Real HTML table on purpose: it is one of the quotable atoms on every
// system page.

import type { SystemLayer } from '@/lib/systems';

export default function LayerSchedule({ layers, sheetCode }: { layers: SystemLayer[]; sheetCode: string }) {
  return (
    <div className="table-scroll">
      <table className="data-table">
        <caption className="spec-label">Layer schedule, drawing {sheetCode}</caption>
        <thead>
          <tr>
            <th scope="col">No.</th>
            <th scope="col">Layer</th>
            <th scope="col">Typical spec</th>
            <th scope="col" className="num">
              Nominal
            </th>
          </tr>
        </thead>
        <tbody>
          {layers.map((layer) => (
            <tr key={layer.n}>
              <td className="num">{layer.n}</td>
              <td className="font-semibold">{layer.label}</td>
              <td className="text-graphite-soft">{layer.material}</td>
              <td className="num">{layer.thickness}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
