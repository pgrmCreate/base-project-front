import {useMutation, useQueryClient} from "@tanstack/react-query";
import {createArticle} from "../api/articles.js";
import {useState} from "react";
import {useNavigate} from "react-router-dom";
import {Spinner} from "./Spinner.jsx";

export function ArticleAdd() {
    const [newArticle, setNewArticle] = useState({title: '', content: '', likes: 0});
    const queryClient = useQueryClient();
    const navigate = useNavigate();
    const {mutate, isPending} = useMutation({
        mutationKey: 'articles',
        mutationFn: createArticle,
        onSuccess : async () => {
            await queryClient.invalidateQueries({queryKey: ['articles']});

            setNewArticle({title: '', content: ''});
            navigate('/');
        }
    })

    function handleAddArticle(e) {
        e.preventDefault();
        mutate({
            title: newArticle.title,
            content: newArticle.content
        });
    }

    function handleChangeNewArticle(key, value) {
        setNewArticle({...newArticle, [key]: value});
    }

    return <div>
        { isPending ? (
            <Spinner />
        ) : (
            <form onSubmit={handleAddArticle}>
                <input type="text" placeholder="titre" value={newArticle.title}
                       onChange={(e) => handleChangeNewArticle('title', e.target.value)}/>
                <input type="text" placeholder="contenu" value={newArticle.content}
                       onChange={(e) => handleChangeNewArticle('content', e.target.value)}/>

                <button>Ajouter</button>
            </form>
        )}

    </div>
}