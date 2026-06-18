export async function fetchArticles() {
    let request = await fetch('http://localhost:3000/articles');

    if (!request.ok) {
        throw new Error('Impossible de charger les articles');
    }

    return request.json();
}

export async function fetchArticleById(targetId) {
    let request = await fetch(`http://localhost:3000/articles/${targetId}`);

    if (!request.ok) {
        throw new Error('Impossible de charger les articles');
    }

    return request.json();
}

export async function createArticle(newArticle) {
    let request = await fetch(`http://localhost:3000/articles/`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(newArticle),
    });

    if (!request.ok) {
        throw new Error('Impossible de charger les articles');
    }

    return request.json();
}

export async function addLikeArticle(targetId) {
    let request = await fetch(`http://localhost:3000/articles/${targetId}/like`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        }
    });

    if (!request.ok) {
        throw new Error('Impossible de charger les articles');
    }

    return request.json();
}