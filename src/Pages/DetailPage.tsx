import { useParams } from "react-router"
import { getData } from "../Services/apiService";
import { useEffect, useState } from "react";
import type { newsDataType } from "./DashboardPage";

export default function DetailPage() {

    useEffect(() => {
        getFullData();
    }, [])

    const { uniqueId } = useParams();

    // Keeping your exact state logic intact
    const [article, setArticle] = useState<newsDataType[]>([]);
    const [detailedData, setDetailedData] = useState<newsDataType | any>([]);

    async function getFullData() {
        const data = await getData();

        const news = data.articles.find(
            (value: newsDataType) => value.publishedAt === uniqueId
        );

        setDetailedData(news || null);
    }

    console.log("Detailed Data : ", detailedData)

    return (
        <div className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">

                <header className="border-b border-gray-200 pb-5 mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Detail Page</h1>
                    </div>
                </header>

                {/* Clean, Functional Article Container */}
                {detailedData && Object.keys(detailedData).length > 0 ? (
                    <main className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">

                        {/* Hero Image Section */}
                        <div className="aspect-[21/9] w-full bg-slate-100 border-b border-slate-100">
                            <img
                                className="w-full h-full object-cover"
                                src={detailedData.urlToImage}
                                alt=""
                            />
                        </div>

                        {/* Article Text Content Wrapper */}
                        <div className="p-6 sm:p-10 lg:p-12">

                            {/* Meta & Tag Badges */}
                            <div className="flex flex-wrap items-center gap-3 mb-6">
                                <span className="bg-indigo-50 text-indigo-700 text-xs font-bold px-3 py-1 rounded-lg">
                                    {detailedData.source?.name}
                                </span>
                                <span className="text-slate-300">|</span>
                                <span className="text-sm text-slate-500 font-medium">
                                    {detailedData.publishedAt}
                                </span>
                            </div>

                            {/* Headline Title */}
                            <h1 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight mb-6">
                                {detailedData.title}
                            </h1>

                            {/* Author Branding Row */}
                            <div className="flex items-center gap-3 pb-6 mb-8 border-b border-slate-100">
                                <div className="h-10 w-10 rounded-full bg-indigo-600 flex items-center justify-center text-white text-sm font-bold shadow-sm">
                                    {detailedData.author ? detailedData.author.charAt(0).toUpperCase() : "A"}
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-sm font-bold text-slate-800">
                                        {detailedData.author || "Unknown Author"}
                                    </span>
                                    <span className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">
                                        Contributor
                                    </span>
                                </div>
                            </div>

                            {/* Main Story Paragraphs */}
                            <p className="text-slate-700 text-base sm:text-lg leading-relaxed font-normal whitespace-pre-line">
                                {detailedData.description}
                            </p>

                        </div>
                    </main>
                ) : (
                    /* Elegant Shimmer/Loading Placeholder State while getting data */
                    <div className="bg-white rounded-3xl border border-slate-200 p-8 text-center py-24 shadow-sm">
                        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-600 mx-auto mb-4"></div>
                        <p className="text-slate-500 font-medium">Loading article details...</p>
                    </div>
                )}

            </div>
        </div>
    );
}