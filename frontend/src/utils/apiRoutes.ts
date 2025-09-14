const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000';

export const API_ENDPOINTS = {
  admin: {
    updateUser: (userID: number | string) => `${API_BASE}/api/users/admin/users/${userID}/`,
    getAllUser: `${API_BASE}/api/users/admin/users/`,
    getpendingReview: `${API_BASE}/api/moderation/reviews/pending/`,
    decidependingReview: (reviewID: number | string) => `${API_BASE}/api/moderation/reviews/${reviewID}/decide/`,
  },
  auth: {
    login: `${API_BASE}/api/users/login/`,
    logout: `${API_BASE}/api/users/logout/`,
    register: `${API_BASE}/api/users/register/`,
    changepassword: `${API_BASE}/api/users/change-password/`,
    // me: `${API_BASE}/api/auth/me/`,
  },
  blog: {
    all: (query: string) => `${API_BASE}/api/blogs/blog/?${query}`,
    add: `${API_BASE}/api/blogs/blog/`,
    byId: (blogID: number | string) => `${API_BASE}/api/blogs/blog/${blogID}/`,
    comment: {
      post: (blogID: number | string) => `${API_BASE}/api/blogs/blog/${blogID}/comment/`,
      getbyID: (commentID: number | string) => `${API_BASE}/api/comments/${commentID}/`,
      update: (commentID: number | string) => `${API_BASE}/api/comments/${commentID}/`,
      delete: (commentID: number | string) => `${API_BASE}/api/comments/${commentID}/`,
      getbyBlog: (blogID: number | string) => `${API_BASE}/api/comments/blogs/${blogID}/`,
      getbyUser: (query: string) => `${API_BASE}/api/comments/?${query}`,
      vote: {
        upvote: (blogID: number | string, commentID: number | string) => `${API_BASE}/api/blogs/blog/${blogID}/comment/${commentID}/upvote/`,
        downvote: (blogID: number | string, commentID: number | string) => `${API_BASE}/api/blogs/blog/${blogID}/comment/${commentID}/downvote/`,
      },
    },
    delete: (blogID: number | string) => `${API_BASE}/api/blogs/blog/${blogID}/`,
    leaderboard: `${API_BASE}/api/leaderboard/blog/`,
    update: (blogID: number | string) => `${API_BASE}/api/blogs/blog/${blogID}/`,
    upload_image: (blogID: number | string) => `${API_BASE}/api/blogs/blog/${blogID}/blogImage/`,
    get_image: (blogID: number | string) => `${API_BASE}/api/blogs/blog/${blogID}/blogImage/`,
    trending: `${API_BASE}/api/blogs/trending/`,
    tag: {
      get: `${API_BASE}/api/tags/`,
      search: (tagName: string, query: string) => `${API_BASE}/api/tags/${tagName}/?${query}`
    },
    vote: {
      upvote: (blogID: number | string) => `${API_BASE}/api/blogs/blog/${blogID}/upvote/`,
      downvote: (blogID: number | string) => `${API_BASE}/api/blogs/blog/${blogID}/downvote/`,
    },
    save: (blogID: number | string) => `${API_BASE}/api/blogs/blog/${blogID}/save/`,
    getSaved: (query: string) => `${API_BASE}/api/saved/?${query}`,
    search: (query: string) => `${API_BASE}/api/blogs/blog/?${query}`
  },
  movies: {
    actor: {
      get: (actorID: number | string) => `${API_BASE}/api/movies/actor/${actorID}/`,
    },
    director: {
      get: (directorID: number | string) => `${API_BASE}/api/movies/director/${directorID}/`,
    },
    all: `${API_BASE}/api/movies/movie/`,
    byId: (movieID: number | string) => `${API_BASE}/api/movies/movie/${movieID}/`,
    inTheatre: `${API_BASE}/api/movies/theatre/`,
    leaderboard: `${API_BASE}/api/leaderboard/movie/`,
    genre: {
      get: `${API_BASE}/api/movies/genre/`,
    },
    recommend: `${API_BASE}/api/movies/recommend/`,
    search: (query: string) => `${API_BASE}/api/movies/movie/?${query}`,
    trending: `${API_BASE}/api/movies/trending/`,
    setWatch: (movieID: number | string) => `${API_BASE}/api/movies/movie/${movieID}/watch/`,
  },
  watchlist: {
    all: `${API_BASE}/api/watchlists/`,
    add: `${API_BASE}/api/watchlists/`,
    removeMovie: (watchlistID: number | string) => `${API_BASE}/api/watchlists/${watchlistID}/items/remove/`,
    addMovie: (watchlistID: number | string) => `${API_BASE}/api/watchlists/${watchlistID}/items/`,
    removeWL: (watchlistID: number | string) => `${API_BASE}/api/watchlists/${watchlistID}/`,
    rename: (watchlistID: number | string) => `${API_BASE}/api/watchlists/${watchlistID}/rename/`,
    addWL: `${API_BASE}/api/watchlists/`,
    byId: (watchlistID: number | string) => `${API_BASE}/api/watchlists/${watchlistID}/`
  },
  rating: {
    add: (movieID: number | string) => `${API_BASE}/api/movies/movie/${movieID}/rate/`,
    delete: (ratingID: number | string) => `${API_BASE}/api/ratings/${ratingID}/`,
    search: (query: string) => `${API_BASE}/api/ratings/?${query}`,
    update: (ratingID: number | string) => `${API_BASE}/api/ratings/${ratingID}/`,
  },
  review: {
    add: (movieID: number | string) => `${API_BASE}/api/movies/movie/${movieID}/review/`,
    delete: (reviewID: number | string) => `${API_BASE}/api/reviews/${reviewID}/`,
    get: (reviewID: number | string | null) => `${API_BASE}/api/reviews/${reviewID}/`,
    search: (query: string) => `${API_BASE}/api/reviews/?${query}`,
    update: (reviewID: number | string) => `${API_BASE}/api/reviews/${reviewID}/`,
    vote: (reviewID: number | string) => `${API_BASE}/api/reviews/${reviewID}/vote/`
  },
  search: {
    movie: (query: string) => `${API_BASE}/api/search/movies/?${query}`,
    people: (query: string) => `${API_BASE}/api/search/people/?${query}`,
    blog: (query: string) => `${API_BASE}/api/search/blogs/?${query}`,
  },
  users: {
    changeprofile: `${API_BASE}/api/users/changemyprofile/`,
    me: `${API_BASE}/api/users/myprofile/`,
    get: (userID: number | string) => `${API_BASE}/api/users/${userID}/`,
  },
  stats: {
    overview: (query: string) => `${API_BASE}/api/stats/overview/?${query}`,
    moviemetrics: `${API_BASE}/api/metrics/movies/aggregate_metrics/`,
    blogmetrics: `${API_BASE}/api/metrics/blogs/aggregate_metrics/`,
  }
};