export default function GenomeGroup({
  groupName,
  expanded,
  toggleGroupExpand,
  orders,
  toggleGenome,
  selectedGenomes,
  tfCountByGenome,
}) {
  return (
    <div className="mb-4">
      {/* Group */}
      <div
        onClick={toggleGroupExpand}
        className="font-bold cursor-pointer mb-1 select-none"
        style={{ color: "#1e3a8a" }} // indigo-700 색상 고정
      >
        {expanded ? "−" : "+"} {groupName}
      </div>

      {expanded &&
        Object.entries(orders).map(([orderName, families]) => (
          <div key={orderName} className="pl-4 mb-2">
            {/* Order */}
            <div
              className="font-semibold mb-1"
              style={{ color: "#374151" }} // gray-700 고정
            >
              {orderName}
            </div>

            {Object.entries(families).map(([familyName, genomes]) => (
              <div key={familyName} className="pl-4 mb-2">
                {/* Family */}
                <div
                  className="italic mb-1"
                  style={{ color: "#4b5563" }} // gray-600 고정
                >
                  {familyName}
                </div>

                <div className="flex flex-wrap gap-2 mt-1">
                  {genomes.map((g) => {
                    const isSelected = selectedGenomes.includes(g.name);

                    return (
                      <div
                        key={g.name}
                        className={`transition-all duration-200 rounded-md p-1`}
                        style={
                          isSelected
                            ? {
                                backgroundColor: "#bbf7d0", // bg-green-200
                                border: "1px solid #15803d", // border-green-600
                                boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
                              }
                            : { backgroundColor: "transparent" }
                        }
                      >
                        <button
                          onClick={() => toggleGenome(g.name)}
                          style={{ color: "#000000", fontWeight: 500 }} // 텍스트 검정 고정
                          className="px-3 py-1 text-left bg-transparent"
                        >
                          {g.name} ({tfCountByGenome[g.name] || 0})
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        ))}
    </div>
  );
}
