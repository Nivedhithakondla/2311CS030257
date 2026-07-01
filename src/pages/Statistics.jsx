import Navbar from "../components/Navbar";

function Statistics() {
  return (
    <div>
      <Navbar />
      <h1>URL Statistics</h1>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Original URL</th>
            <th>Short URL</th>
            <th>Clicks</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td colSpan="3">No data available</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default Statistics;