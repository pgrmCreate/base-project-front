import './App.css'
import {ArticlesList} from "./components/ArticlesList.jsx";
import {Routes, Route} from 'react-router-dom';
import {ArticleDetails} from "./components/ArticleDetails.jsx";
import {ArticleAdd} from "./components/ArticleAdd.jsx";
import {Navbar} from "./components/Navbar.jsx";

function App() {
    return (
        <div>
            <Navbar/>

            <div className="page-container">
                <Routes>
                    <Route path="/" element={<ArticlesList/>}/>
                    <Route path="/articles/:id" element={<ArticleDetails/>}/>
                    <Route path="/ajouter-article" element={<ArticleAdd/>}/>
                </Routes>
            </div>
        </div>

    )
}

export default App
