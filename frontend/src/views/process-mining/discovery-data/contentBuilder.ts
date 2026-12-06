import { ArticleStructure } from "../../blog/article/articleElement.js"

export interface CarouselPhoto {
  src: string
  header?: string
  subtitle?: string
}

// Same dataset used by the legacy discovery layout.
const ROAD_FINES_LOG = "road fines (https://doi.org/10.4121/uuid:270fd440-1057-4fb9-89a9-b699b47990f5)"

/**
 * Chainable builder for the sections shown beneath a timeline point.
 * Sections render in the order they are added; call build() to get the
 * ArticleStructure expected by TimelinePoint.
 */
export class DiscoveryContentBuilder {
  private readonly article: ArticleStructure

  constructor(title: string, id: string = title) {
    this.article = new ArticleStructure(title, id)
  }

  /** Paragraph of text, HTML allowed. */
  text(text: string): this {

    let paragraphs = text.split(/\n\s*\n/)
      .map(paragraph => paragraph.trim().replace(/\s*\n\s*/g, " "))
      .filter(paragraph => paragraph.length > 0)
    for (const paragraph of paragraphs) {
      this.article.addTextSection(paragraph)
    }
    return this
  }

  /** Figure, path is relative to /figures/. */
  figure(path: string, alt: string): this {
    this.article.addFigure(path, alt)
    return this
  }

  /** Discovery outcome from /figures/process-mining/discovery/ with the standard road fines caption. */
  outcome(file: string, technique: string): this {
    return this.figure(
      `process-mining/discovery/${file}`,
      `${technique} applied to the ${ROAD_FINES_LOG} event log.`
    )
  }

  code(code: string, lang: string, label: string): this {
    this.article.addCode(code, lang, label)
    return this
  }

  /** Python snippet with the standard pmkoalas road fines caption. */
  pmkoalas(code: string): this {
    return this.code(
      code,
      "python",
      "Code snippet to run the technique over the road fines log using pmkoalas."
    )
  }

  quote(text: string, quotee: string): this {
    this.article.addQuote(text, quotee)
    return this
  }

  definition(name: string, content: string): this {
    this.article.addDefintion(name, content)
    return this
  }

  profile(name: string, photo: string, blurb: string, align: "L" | "R" = "L"): this {
    this.article.addProfile(name, photo, blurb, align)
    return this
  }

  youtube(url: string, title: string, pretext: string = "", posttext: string = ""): this {
    this.article.addYoutubeSection(url, title, pretext, posttext)
    return this
  }

  pdf(file: string, title: string): this {
    this.article.addPdfSection(file, title)
    return this
  }

  carousel(title: string, ...photos: CarouselPhoto[]): this {
    this.article.addCarousel(title, ...photos)
    return this
  }

  reference(reference: string): this {
    this.article.addReference(reference)
    return this
  }

  build(): ArticleStructure {
    return this.article
  }
}

export function discoveryContent(title: string, id?: string): DiscoveryContentBuilder {
  return new DiscoveryContentBuilder(title, id)
}

export interface DiscoveryPipelineOptions {
  /** File name in /figures/process-mining/discovery/. */
  figure?: string
  /** Plain text description, blank lines separate paragraphs. */
  info?: string
  /** pmkoalas python snippet that runs the technique over the road fines log. */
  code?: string
}

const PLACEHOLDER_FIGURE = "roadfines-technique.svg"
const PLACEHOLDER_INFO = `
Lorem ipsum dolor sit amet, consectetur adipisicing elit.
Laudantium doloremque, laboriosam officia facere eligendi quam
reiciendis, rem explicabo dolores tenetur libero minus, facilis
quibusdam. Consectetur amet beatae fuga, architecto magnam.
`

function escapeHtml(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
}

/**
 * The standard layout of a timeline point: outcome figure, description
 * paragraphs, then the pmkoalas snippet. Missing parts fall back to
 * placeholders (figure, description) or are omitted (code). The unbuilt builder
 * is returned so more sections can be chained before build().
 */
export function discoveryPipeline(
  title: string,
  { figure, info, code }: DiscoveryPipelineOptions = {}
): DiscoveryContentBuilder {
  const builder = discoveryContent(title).outcome(figure ?? PLACEHOLDER_FIGURE, title)
  const paragraphs = (info ?? PLACEHOLDER_INFO)
    .split(/\n\s*\n/)
    .map(paragraph => paragraph.trim().replace(/\s*\n\s*/g, " "))
    .filter(paragraph => paragraph.length > 0)
  for (const paragraph of paragraphs) {
    builder.text(escapeHtml(paragraph))
  }
  if (code != null) {
    builder.pmkoalas(code.trim())
  }
  return builder
}
