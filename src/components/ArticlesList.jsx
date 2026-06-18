import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {addLikeArticle, fetchArticles} from "../api/articles.js";
import {Spinner} from "./Spinner.jsx";
import './ArticleList.css';

export function ArticlesList() {
    const queryClient = useQueryClient();
    const {data: articles = [], isPending } = useQuery({
        queryKey: ['articles'],
        queryFn: fetchArticles
    });

    const {mutate} = useMutation({
        mutationKey: ['articles', 'like'],
        mutationFn: addLikeArticle,
        onMutate: async (targetId) => {
            await queryClient.cancelQueries({queryKey: ['articles']});

            const previousArticles = queryClient.getQueryData(['articles']);

            queryClient.setQueryData(['articles'], (old = []) => {
                return old.map((item) => item.id === targetId ? {...item, likes: item.likes + 1 } : item);
            });

            return {previousArticles}
        },
        onError: (_error, _targetId, context) => {
            queryClient.setQueryData(['articles'], context.previousArticles);
        },
        onSettled: async (_data, _error, targetId) => {
            await queryClient.invalidateQueries({ queryKey: ['articles'] });
            await queryClient.invalidateQueries({ queryKey: ['articles', targetId] });
        },
    });

    function handleAddLike(targetId) {
        mutate(targetId);
    }


    return <div className="article-page">
        { isPending ? (
            <Spinner />
        ) : (
            <ul className="article-container" >
                {articles.map((article) => (
                    <li className="article-card" key={article.id}>
                        <p>{ article.title }</p>
                        <p>likes : { article.likes}</p>
                        <button onClick={() => handleAddLike(article.id)}>j'aime!</button>
                    </li>
                ))}
            </ul>
        )}
    </div>
}