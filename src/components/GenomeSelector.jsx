import GenomeGroup from "./GenomeGroup";

export default function GenomeSelector({
  groupOrder,
  groupOrderFamilyMap,
  selectedGenomes,
  setSelectedGenomes,
  expandedGroups,
  setExpandedGroups,
  tfCountByGenome,
}) {
  const toggleGroupExpand = (groupKey) => {
    setExpandedGroups((prev) => {
      const next = new Set(prev);
      next.has(groupKey) ? next.delete(groupKey) : next.add(groupKey);
      return next;
    });
  };

  // 멀티 선택 유지 로직
  const toggleGenome = (genomeName) => {
    setSelectedGenomes((prev) =>
      prev.includes(genomeName)
        ? prev.filter((g) => g !== genomeName)
        : [...prev, genomeName]
    );
  };

  return (
    <div
      className="border p-4 rounded-md max-h-[500px] overflow-y-auto"
      style={{ backgroundColor: "#ffffff", color: "#000000" }} // ✅ 배경/텍스트 색상 고정
    >
      {groupOrder.map((groupName) => {
        const orders = groupOrderFamilyMap[groupName];
        if (!orders) return null;

        const groupKey = `group:${groupName}`;
        const expanded = expandedGroups.has(groupKey);

        return (
          <GenomeGroup
            key={groupName}
            groupName={groupName}
            expanded={expanded}
            toggleGroupExpand={() => toggleGroupExpand(groupKey)}
            orders={orders}
            toggleGenome={toggleGenome}
            selectedGenomes={selectedGenomes}
            tfCountByGenome={tfCountByGenome}
            style={{ color: "#000000" }} // ✅ 하위 컴포넌트에도 색상 전달
          />
        );
      })}
    </div>
  );
}
