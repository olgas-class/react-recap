import "./App.css";
import axios from "axios";
import Card from "./components/Card";
import { useEffect, useState } from "react";

function App() {
  const [recipes, setRecipes] = useState([]);
  const [tags, setTags] = useState([]);
  const [selectedTag, setSelectedTag] = useState("");

  // https://dummyjson.com/recipes?limit=10&skip=0
  function fetchRecipes() {
    if (selectedTag !== "") {
      axios
        .get(`https://dummyjson.com/recipes/tag/${selectedTag}`)
        .then((resp) => {
          console.log(resp);

          setRecipes(resp.data.recipes);
        });
    } else {
      axios
        .get("https://dummyjson.com/recipes?limit=10&skip=0")
        .then((resp) => {
          // console.log(resp.data.recipes);
          setRecipes(resp.data.recipes);
        });
    }
  }

  function fetchTags() {
    axios.get("https://dummyjson.com/recipes/tags").then((resp) => {
      setTags(resp.data);
    });
  }

  useEffect(
    function () {
      fetchRecipes();
    },
    [selectedTag]
  );

  useEffect(() => {
    fetchTags();
  }, []);

  return (
    <>
      <div className="container py-5">
        <div className="my-4">
          <label htmlFor="">Seleziona Tag</label>
          <select
            className="form-select"
            name=""
            id=""
            value={selectedTag}
            onChange={(event) => setSelectedTag(event.target.value)}
          >
            <option value="">Tutti</option>
            {tags.map((tag, index) => (
              <option key={index} value={tag}>
                {tag}
              </option>
            ))}
          </select>
        </div>

        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-3">
          {recipes.map((recipe) => (
            <Card key={recipe.id} recipe={recipe} altraProp="ciao" />
          ))}
        </div>
      </div>
    </>
  );
}

export default App;
