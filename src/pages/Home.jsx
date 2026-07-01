import Navbar from "../components/Navbar";
import ShortenerForm from "../components/ShortenerForm";
import UrlList from "../components/UrlList";

function Home() {
  return (
    <div>
      <Navbar />
      <h1>URL Shortener</h1>
      <ShortenerForm />
      <UrlList />
    </div>
  );
}

export default Home;