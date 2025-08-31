import { useEffect, useState } from "react";
import { results, students } from "../data";
import { calcScore } from "../utils/calcScores";
import { formatTimeAgo } from "../utils/helper";
import { BookOpen, Users, Calendar, Trophy, X, Award } from "lucide-react";

const textsub = "text-sm  font-semibold";
const textName = "text-2xl  font-semibold";
const textssub = "text-xl  font-semibold";
export default function TVResultsPage() {
  const [currentResultIndex, setCurrentResultIndex] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Sort by latest
  const sortedResults = [...results]
    .filter((r) => r.datePublished)
    .sort((a, b) => new Date(b.datePublished) - new Date(a.datePublished));

  useEffect(() => {
    if (!sortedResults.length) return;

    const transitionDuration = 500;

    const interval = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentResultIndex((prev) => (prev + 1) % sortedResults.length);
        setIsTransitioning(false);
      }, transitionDuration);
    }, 12000);

    return () => clearInterval(interval);
  }, [sortedResults.length]);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  if (!sortedResults.length) {
    return (
      <div className="bg-slate-900 text-white min-h-screen flex items-center justify-center text-center p-8">
        <div>
          <Trophy className="h-24 w-24 mx-auto mb-6 text-yellow-500" />
          <h1 className="text-3xl font-bold mb-4">NAHJ ARTFEST 2025</h1>
          <p className="text-2xl text-slate-400">No results published yet.</p>
        </div>
      </div>
    );
  }

  const current = sortedResults[currentResultIndex];

  return (
    <div
      className={`bg-mafeeh flex justify-between  text-white min-h-screen overflow-hidden transition-opacity duration-500 ${isLoaded ? "opacity-100" : "opacity-0"
        }`}
    >
      {/* Header */}
      <div className=" border-b-4 border-yellow-500 bg-transaparent relative ">
        {/* Live indicator */}
        <div className="flex items-center px-10 py-4 absolute gap-2 top-1">
          <div className="w-fit bg-red-600 text-white px-3 py-1 rounded-full text-lg font-medium flex items-center gap-2">
            <div className="h-2 w-2 bg-white rounded-full animate-pulse"></div>
            LIVE
          </div>
          <div className="flex items-center gap-3 ">
            <div className="text-lg text-slate-300">
              {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </div>
          </div>
        </div>

        <div className="h-full flex flex-col items-center justify-center ">
          {/* <div className="flex items-center gap-4">
            <Trophy className="h-12 w-12 text-yellow-500" />
            <div>
              <h1>Ma'feeh</h1>
              <span className="text-md">NAHJ ARTFEST 2025</span>
              <p className="text-xl text-slate-300">Results Display</p>
            </div>
          </div> */}




          <div className="flex justify-between items-center">
            <div className="max-w-[250px] ml-15 ">
              <img src="/logo-gold.png" alt="" />
              <img src="/typo.png" alt="" className="w-[250px] mx-auto" />
            </div>
          </div>
        </div>


      </div>

      <div className="h-full w-30 bg-white">

      </div>

      {/* my-20  */}
      <div className={` flex justify-center  items-center transition-all duration-500 ${isTransitioning ? "opacity-0" : "opacity-100"}`}>
        <div className="p-5 mx-10  backdrop-blur-xs bg-gradient-to-br from-amber-500/20 rounded-xl text-amber-500">
          {/* Program Info */}

          <div className=" border-b-2 border-slate-700  py-6 ">
            <div className="max-w-7xl mx-auto ">
              <div className="flex items-center justify-between flex-wrap gap-4 ">
                <div className="">
                  <h2 className="text-3xl font-bold mb-2">{current.programName}</h2>
                  <div className="flex flex-wrap gap-6 text-xs  text-amber-500">
                    <span className="flex items-center gap-2">
                      <BookOpen className="h-5 w-5" />
                      Program ID: <span className={textsub}>: {current.programId}</span>
                    </span>
                    <span className="flex items-center gap-2">
                      <Users className="h-5 w-5" />
                      <span className={textsub}>{current.placements.length}</span> Participants
                    </span>
                    <span className="flex items-center gap-2">
                      <Calendar className="h-5 w-5" />
                      Published <span className={textsub}>: {formatTimeAgo(current.datePublished)}</span>
                    </span>
                  </div>
                </div>
                <div className="bg-yellow-100 text-slate-900 px-4 py-2 rounded-lg text-xl font-bold">
                  {current.category}
                </div>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="p-8 max-w-7xl mx-auto">
            <div className="space-y">
              {current.placements.map((p, idx) => {
                const student = students.find((s) => s.id === p.studentId);
                const name = student?.name || "Unknown Student";
                const team = student?.team || "—";
                const isAbsent = p.isAbsent || false;

                const score = isAbsent ? -1 : calcScore(p.position, p.grade, "single");

                const hasPosition = p.position;
                const hasGrade = p.grade && p.grade !== "-";

                return (
                  <div
                    key={idx}
                    className={`rounded-lg py-3 `}
                  >
                    <div className="flex items-center justify-between gap-6">
                      {/* Left: Position & Student Info */}
                      <div className="flex items-center gap-6 flex-1">


                        {/* Student Info */}
                        <div>
                          <h3 className={`${textName} font-semibold mb-1`}>{name}</h3>
                          <p className="text-slate-400 text-lg">
                            ID: <span className={textssub}>{p.studentId}</span> • Team <span className={textssub}>{team}</span>
                          </p>
                        </div>
                      </div>

                      {/* Center: Awards */}
                      <div className="flex gap-6">
                        {hasPosition && (
                          <div className="text-center">
                            <div className="text-slate-300 text-sm uppercase mb-1">Position</div>
                            <div className="text-2xl font-bold">
                              {p.position === 1
                                ? "1st"
                                : p.position === 2
                                  ? "2nd"
                                  : p.position === 3
                                    ? "3rd"
                                    : `${p.position}th`}
                            </div>
                          </div>
                        )}

                        {hasGrade && (
                          <div className="text-center">
                            <div className="text-slate-400 text-sm uppercase mb-1">Grade</div>
                            <div className="text-xl font-bold text-green-400">{p.grade}</div>
                          </div>
                        )}

                        {isAbsent && (
                          <div className="bg-red-600 text-white px-3 py-1 rounded text-sm font-medium">
                            ABSENT
                          </div>
                        )}
                      </div>

                      {/* Right: Score */}
                      {/* <div className="text-right">
                      <div className="text-slate-400 text-sm uppercase mb-1">Score</div>
                      <div
                        className={`text-2xl font-bold ${
                          score > 0
                            ? "text-yellow-400"
                            : score === 0
                            ? "text-slate-400"
                            : "text-red-400"
                        }`}
                      >
                        {score}
                      </div>
                    </div> */}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="fixed bottom-0 left-0 right-0 h-1 bg-slate-700">
        <div
          className="h-full bg-yellow-500 transition-all duration-12000 ease-linear"
          key={currentResultIndex}
          style={{
            width: '0%',
            animation: 'progress 12s linear forwards'
          }}
        />
      </div>

      {/* Progress Indicators */}
      <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 flex gap-2 bg-slate-800 px-4 py-2 rounded-full">
        {sortedResults.map((_, i) => (
          <div
            key={i}
            className={`h-2 w-2 rounded-full ${i === currentResultIndex
              ? "bg-yellow-500"
              : "bg-slate-600"
              }`}
          />
        ))}
      </div>

      <style jsx>{`
        @keyframes progress {
          from { width: 0%; }
          to { width: 100%; }
        }
      `}</style>
    </div>
  );
}