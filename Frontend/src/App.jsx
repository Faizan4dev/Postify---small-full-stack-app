import {BrowserRouter , Routes , Route} from "react-router-dom";
import CreatePost from "./pages/CreatePost";
import Feed from "./pages/Feed";

const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element = {<Feed/>} />
          <Route path="/create-post" element={<CreatePost/>} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App

// App automatically renders feed page as it is set as homepage url , then we can go to create post page using
// the create post button at the feed page