## Adding new discovery techniques to timelime

To add a new technique, insert a `TimelinePoint` into the array exported from
`discovery-data/discoveryData.js`:

```js
new TimelinePoint(year, title, paper, shortInfo, content)
```

`shortInfo` is the timeline summary. `content` is optional; it can be a
pipeline/builder (built automatically) or a built `ArticleStructure`. If
omitted, it defaults to a placeholder `discoveryPipeline(title)`.

### Standard layout: `discoveryPipeline`

Outcome figure, then description paragraphs (split on blank lines, escaped as
plain text), then a pmkoalas code snippet.

```js
new TimelinePoint(2024, "Example Miner", "Paper reference",
    "A short timeline summary.",
    discoveryPipeline("Example Miner", {
        figure: "roadfines-example.svg", // default: roadfines-technique.svg
        info: "First paragraph.\n\nSecond paragraph.",
        code: `print('example')`,
    }))
```

### Custom layout: `discoveryContent`

`discoveryPipeline` returns an unbuilt builder, so more sections can be chained.
Use `discoveryContent(title)` to start from scratch. Methods: `text`, `figure`,
`outcome`, `code`, `pmkoalas`, `quote`, `definition`, `profile`, `youtube`,
`pdf`, `carousel`, `reference`, `build()`. Text is HTML; figure paths are
relative to `/figures/`, as on blog articles.

```js
discoveryContent("Example Miner")
    .outcome("roadfines-example.svg", "Example")
    .text("An explanation with <b>formatting</b>.")
    .reference("A reference for the technique.")
```

The builder lives in `contentBuilder.ts`. The title, year, paper and timeline
summary are always rendered by the page header.
