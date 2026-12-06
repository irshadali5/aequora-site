use pulldown_cmark::{Event, HeadingLevel, Options, Parser, Tag, TagEnd};

#[derive(Debug, Clone)]
pub struct TocItem {
    pub id: String,
    pub text: String,
    pub level: u8,
}

pub struct RenderedMarkdown {
    pub html: String,
    pub toc: Vec<TocItem>,
}

fn slugify(s: &str) -> String {
    let mut out = String::with_capacity(s.len());
    let mut prev_dash = false;
    for ch in s.chars() {
        if ch.is_ascii_alphanumeric() {
            out.push(ch.to_ascii_lowercase());
            prev_dash = false;
        } else if !prev_dash && !out.is_empty() {
            out.push('-');
            prev_dash = true;
        }
    }
    while out.ends_with('-') {
        out.pop();
    }
    if out.is_empty() {
        "section".to_string()
    } else {
        out
    }
}

fn html_escape(s: &str) -> String {
    let mut out = String::with_capacity(s.len());
    for ch in s.chars() {
        match ch {
            '&' => out.push_str("&amp;"),
            '<' => out.push_str("&lt;"),
            '>' => out.push_str("&gt;"),
            '"' => out.push_str("&quot;"),
            '\'' => out.push_str("&#39;"),
            _ => out.push(ch),
        }
    }
    out
}

/// Renders Markdown to HTML and extracts a Table of Contents for h2/h3 headings.
pub fn render_markdown(md: &str) -> RenderedMarkdown {
    let mut options = Options::empty();
    options.insert(Options::ENABLE_TABLES);
    options.insert(Options::ENABLE_STRIKETHROUGH);
    options.insert(Options::ENABLE_TASKLISTS);

    let parser = Parser::new_ext(md, options);
    let mut toc: Vec<TocItem> = Vec::new();
    let mut events: Vec<Event<'_>> = Vec::new();

    let mut in_heading: Option<HeadingLevel> = None;
    let mut heading_text = String::new();
    let mut heading_events: Vec<Event<'_>> = Vec::new();

    for event in parser {
        match &event {
            Event::Start(Tag::Heading { level, .. }) => {
                in_heading = Some(*level);
                heading_text.clear();
                heading_events.clear();
            }
            Event::End(TagEnd::Heading(_)) => {
                if let Some(level) = in_heading.take() {
                    let id = slugify(&heading_text);
                    let lvl_num = match level {
                        HeadingLevel::H1 => 1,
                        HeadingLevel::H2 => 2,
                        HeadingLevel::H3 => 3,
                        HeadingLevel::H4 => 4,
                        HeadingLevel::H5 => 5,
                        HeadingLevel::H6 => 6,
                    };
                    if lvl_num == 2 || lvl_num == 3 {
                        toc.push(TocItem {
                            id: id.clone(),
                            text: heading_text.clone(),
                            level: lvl_num,
                        });
                    }
                    events.push(Event::Html(
                        format!("<h{lvl_num} id=\"{}\">", html_escape(&id)).into(),
                    ));
                    events.extend(heading_events.drain(..));
                    events.push(Event::Html(format!("</h{lvl_num}>\n").into()));
                }
            }
            _ if in_heading.is_some() => {
                match &event {
                    Event::Text(t) | Event::Code(t) => heading_text.push_str(t),
                    _ => {}
                }
                heading_events.push(event);
            }
            _ => events.push(event),
        }
    }

    let mut html = String::with_capacity(md.len() + 256);
    pulldown_cmark::html::push_html(&mut html, events.into_iter());

    // Linkify AEQ-INV-XXX codes when not already inside an attribute or tag
    let html = linkify_invariants(&html);

    RenderedMarkdown { html, toc }
}

fn linkify_invariants(html: &str) -> String {
    let mut out = String::with_capacity(html.len());
    let bytes = html.as_bytes();
    let mut i = 0;
    let mut in_tag = false;
    while i < bytes.len() {
        if bytes[i] == b'<' {
            in_tag = true;
            out.push('<');
            i += 1;
            continue;
        }
        if bytes[i] == b'>' {
            in_tag = false;
            out.push('>');
            i += 1;
            continue;
        }
        if !in_tag && html[i..].starts_with("AEQ-INV-") {
            let rest = &html[i + 8..];
            let len = rest
                .bytes()
                .take_while(|b| b.is_ascii_alphanumeric())
                .count();
            if len > 0 {
                let code = &html[i..i + 8 + len];
                out.push_str(&format!(
                    "<button type=\"button\" class=\"inv-inline-badge\" hx-get=\"/partials/invariant/{code}\" hx-target=\"#modal-root\" hx-swap=\"innerHTML\">{code}</button>"
                ));
                i += 8 + len;
                continue;
            }
        }
        let ch = html[i..].chars().next().unwrap();
        out.push(ch);
        i += ch.len_utf8();
    }
    out
}
