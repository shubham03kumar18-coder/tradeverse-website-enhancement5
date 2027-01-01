export function getUniqueEbookTags(tags: readonly string[] | null | undefined): string[] {
  const seen = new Set<string>()

  return (tags ?? []).reduce<string[]>((uniqueTags, tag) => {
    const label = tag.trim()
    const key = label.toLowerCase()

    if (label && !seen.has(key)) {
      seen.add(key)
      uniqueTags.push(label)
    }

    return uniqueTags
  }, [])
}
