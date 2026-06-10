import { useEffect, useState } from "react";
import { getData, searchNewsData } from "../Services/apiService"
import toast from "react-hot-toast";
import { useNavigate } from "react-router";

export interface newsDataType {
    urlToImage: string,
    title: string,
    source: {
        id: string,
        name: string,
    },
    author: string,
    publishedAt: string,
    description: string
}

export default function DashboardPage() {



    useEffect(() => {
        getNewsData();
    }, []);

    const [newsAllData, setNewsAllData] = useState<newsDataType[]>([]);
    const [loader, setLoader] = useState<boolean>(false);
    const [searchNews, setSearchNews] = useState("");
    const navigate = useNavigate();

    async function getNewsData() {
        setLoader(true);
        const data = await getData();

        if (data.status === "ok") {
            toast.success("Data fetched successfully");
            setNewsAllData(data.articles);
        }
        else {
            toast.error("Data fetch unsuccessfull");
        }
        setLoader(false);
    }

    async function searchNewsArticles() {
        setLoader(true);
        const searchedData = await searchNewsData(searchNews);

        if (searchedData.status === "ok") {
            toast.success("Data fetched successfully");
            setNewsAllData(searchedData.articles);
        } else {
            toast.error("Data fetch unsuccessfull");
        }
        setLoader(false);
    }

    function goToDetailPage(uniqueId: string) {
        navigate(`/detail-page/${uniqueId}`);
    }

    return (
        <div className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">

                {/* Header */}
                <header className="border-b border-gray-200 pb-5 mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Dashboard Page</h1>
                    </div>
                    <div className="flex items-center gap-2 w-full sm:max-w-sm">
                        <input
                            type="text"
                            name="search"
                            onChange={(e => setSearchNews(e.target.value))}
                            placeholder="Search articles..."
                            className="w-full px-4 py-2 bg-white border border-gray-300 rounded-xl text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 shadow-sm transition-all"
                        />
                        <button onClick={searchNewsArticles} className="flex items-center justify-center bg-indigo-600 hover:bg-indigo-700 text-white p-2 rounded-xl shadow-sm hover:shadow transition-all duration-200 active:scale-95 shrink-0" aria-label="Search">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth={2.5}
                                stroke="currentColor"
                                className="w-5 h-5"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.602 10.602Z" />
                            </svg>
                        </button>
                    </div>
                </header>

                {/* Loader */}
                {loader && (
                    <div className="flex justify-center items-center py-20">
                        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600"></div>
                        <span className="ml-3 text-gray-600 font-medium">Loading...</span>
                    </div>
                )}

                {/* Cards Grid */}
                <main className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {newsAllData.map((data, idx) => {
                        return (
                            <button key={idx} onClick={() => goToDetailPage(data.publishedAt)}>
                                <article className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col hover:shadow-md transition-shadow duration-300">

                                    {/* Image */}
                                    <figure className="h-48 w-full bg-gray-100 overflow-hidden">
                                        <img className="w-full h-full object-cover" src={data.urlToImage} alt={data.title} />
                                    </figure>

                                    {/* Content Body */}
                                    <div className="p-5 flex flex-col flex-1">

                                        {/* Source Badge */}
                                        <span className="inline-block self-start bg-blue-50 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-md mb-3">
                                            {data.source.name}
                                        </span>

                                        {/* Title */}
                                        <h2 className="text-lg font-bold text-gray-900 line-clamp-2 mb-2">{data.title}</h2>

                                        {/* Description */}
                                        <p className="text-sm text-gray-600 line-clamp-3 mb-4 flex-1">{data.description}</p>

                                        {/* Footer Meta Details */}
                                        <footer className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between text-xs text-gray-400 font-medium">
                                            <p className="truncate max-w-[140px]">By {data.author}</p>
                                            <time dateTime={data.publishedAt}>{data.publishedAt}</time>
                                        </footer>

                                    </div>
                                </article>
                            </button>
                        );
                    })}
                </main>

            </div>
        </div>
    );
}