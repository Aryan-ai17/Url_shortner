import { useEffect, useState } from "react";
import { getMyUrls,deleteUrl } from "../services/urlService";
import Button from "../components/Button";

function Dashboard() {
  const [urls, setUrls] = useState([]);
  const [copied, setCopied] =useState("");

  async function fetchUrls() {
    try {
      const data = await getMyUrls();
      setUrls(data.urls);

      console.log(data.urls);
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    fetchUrls();
  }, []);
  function handleCopy(shortUrl){
    navigator.clipboard.writeText(shortUrl);
    setCopied(shortUrl)
    setTimeout(() =>{
      setCopied("");
    },2000);
  }
  async function handleDelete(shortCode) {
    if (!window.confirm("Are you sure you want to delete this URL?")) {
    return;
  }
  try {
    await deleteUrl(shortCode);
    setUrls((prevUrls) =>
      prevUrls.filter((url) => url.shortCode !== shortCode)
    );


    console.log("Deleted");
  } catch (error) {
    console.error(error);
  }
}

  return (
  <div>
    <h1>Dashboard</h1>

    {urls.map((url) => (
      <div key={url._id}
      className="border rounded-lg p-4 shadow mb-4"
      >
        <p>Original URl: {url.originalUrl}
        </p>
        <p>
  Short URL:{" "}
  <a
    href={url.shortUrl}
    target="_blank"
    rel="noopener noreferrer"
    className="text-blue-600 underline"
  >
    {url.shortUrl}
  </a>
</p>
        <p>Clicks: {url.clicks}</p>
        <Button onClick={() => handleCopy(url.shortUrl)}>
          {copied == url.shortUrl ? "Copied!":"Copy"}
        </Button>
        <Button onClick={() => handleDelete(url.shortCode)}>
         Delete
        </Button>

      </div>
    ))}
  </div>
);
}

export default Dashboard;