import {useQuery} from "@tanstack/react-query";
import {fetchArticleById} from "../api/articles.js";
import {Spinner} from "./Spinner.jsx";
import {useParams}  from "react-router-dom";

export function ArticleDetails() {
    const params = useParams();
    const {data: article, isPending} = useQuery({
        queryKey: ['articles', params.id],
        queryFn: () => fetchArticleById(params.id),
        enabled: params.id != null
    });


    return <div>
        { isPending ? (
            <Spinner />
        ) : (
            <p>{ article.title }</p>
        )}

    </div>
}