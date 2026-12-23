# frozen_string_literal: true

# Generates localized project pages, project category pages, blog URLs,
# and sitemap.xml from the _projects collection and _posts.
# Only projects with status "published" and visibility "public" are built.

module RezaPortfolio
  module_function

  def public_projects(site)
    collection = site.collections['projects']
    return [] unless collection

    docs = collection.docs.select do |doc|
      doc.data['published'] == true &&
        doc.data['status'].to_s == 'published' &&
        doc.data['visibility'].to_s == 'public'
    end
    docs.sort_by { |doc| doc.data['date'] ? doc.data['date'].to_s : '0000-00-00' }.reverse
  end

  def slugify(value)
    value.to_s.downcase.strip.gsub(/[^a-z0-9]+/, '-').gsub(/^-|-$/, '')
  end

  def localized(doc, key, lang)
    fallback = doc.data[key].to_s
    return fallback if lang == 'en'

    value = doc.data["#{key}_id"]
    value.nil? || value.to_s.strip.empty? ? fallback : value.to_s
  end
end

class RezaProjectPage < Jekyll::PageWithoutAFile
  def initialize(site, dir, name, data, content = '')
    super(site, site.source, dir, name)
    self.content = content
    self.data = data
  end
end

class RezaPortfolioGenerator < Jekyll::Generator
  safe true
  priority :normal

  def generate(site)
    converter = site.find_converter_instance(Jekyll::Converters::Markdown)
    docs = RezaPortfolio.public_projects(site)

    docs.each do |doc|
      slug = doc.data['slug'].to_s
      slug = doc.basename_without_ext if slug.empty?
      doc.data['slug'] = slug

      en_category = doc.data['category'].to_s
      id_category = doc.data['category_id'].to_s.strip.empty? ? en_category : doc.data['category_id'].to_s
      doc.data['category_en'] = en_category
      doc.data['category_id'] = id_category
      doc.data['category_slug'] = RezaPortfolio.slugify(en_category)
    end

    site.data['public_projects'] = docs

    categories = []
    docs.each do |doc|
      slug = doc.data['category_slug']
      next if categories.any? { |cat| cat['slug'] == slug }

      categories << {
        'slug' => slug,
        'en' => doc.data['category_en'],
        'id' => doc.data['category_id'],
        'count' => docs.count { |d| d.data['category_slug'] == slug }
      }
    end
    categories.sort_by! { |cat| cat['en'].downcase }
    site.data['project_categories'] = categories

    # One Markdown file per project -> one page per language.
    # The body can contain both languages separated by <!-- lang:id -->.
    docs.each do |doc|
      slug = doc.data['slug']
      parts = doc.content.to_s.split(/<!--\s*lang:id\s*-->/, 2)
      bodies = { 'en' => parts[0].to_s, 'id' => parts[1] || parts[0].to_s }
      title_en = doc.data['title'].to_s
      title_id = RezaPortfolio.localized(doc, 'title', 'id')
      summary_en = doc.data['summary'].to_s
      summary_id = RezaPortfolio.localized(doc, 'summary', 'id')
      role_en = doc.data['role'].to_s
      role_id = RezaPortfolio.localized(doc, 'role', 'id')

      %w[en id].each do |lang|
        dir = lang == 'id' ? 'id/projects' : 'projects'
        page_data = doc.data.dup.merge(
          'layout' => 'project',
          'lang' => lang,
          'nav' => 'projects',
          'ref' => "project:#{slug}",
          'project_slug' => slug,
          'title' => "#{lang == 'id' ? title_id : title_en} — #{site.config['title']}",
          'description' => lang == 'id' ? summary_id : summary_en,
          'title_en' => title_en,
          'title_id' => title_id,
          'summary_en' => summary_en,
          'summary_id' => summary_id,
          'role_en' => role_en,
          'role_id' => role_id
        )
        page_data['permalink'] = lang == 'id' ? "/id/projects/#{slug}/" : "/projects/#{slug}/"
        html_body = converter.convert(bodies[lang])
        site.pages << RezaProjectPage.new(site, dir, 'index.html', page_data, html_body)
      end
    end

    categories.each do |cat|
      %w[en id].each do |lang|
        dir = lang == 'id' ? 'id/projects/category' : 'projects/category'
        label = cat[lang]
        description =
          if lang == 'id'
            "Proyek Reza Riyaldi dalam kategori #{label}."
          else
            "Projects by Reza Riyaldi in the #{label} category."
          end
        page_data = {
          'layout' => 'category',
          'lang' => lang,
          'nav' => 'projects',
          'ref' => "project-category:#{cat['slug']}",
          'category_slug' => cat['slug'],
          'category_label' => label,
          'title' => "#{label} — #{site.config['title']}",
          'description' => description,
          'permalink' => lang == 'id' ? "/id/projects/category/#{cat['slug']}/" : "/projects/category/#{cat['slug']}/"
        }
        site.pages << RezaProjectPage.new(site, dir, 'index.html', page_data)
      end
    end

    # Blog posts: keep one file per language, derive clean URLs from lang + slug.
    site.posts.docs.each do |post|
      lang = post.data['lang'].to_s
      lang = 'en' if lang.empty?
      slug = post.data['post_slug'].to_s
      slug = Jekyll::Utils.slugify(post.data['title'].to_s) if slug.empty?
      post.data['slug'] = slug
      post.data['lang'] = lang
      post.data['nav'] = 'blog'
      post.data['ref'] = "post:#{slug}" if post.data['ref'].to_s.empty?
      post.data['permalink'] = lang == 'id' ? "/id/blog/#{slug}/" : "/blog/#{slug}/"
    end

    site.data['lang_posts'] = {
      'en' => site.posts.docs.select { |post| post.data['lang'] == 'en' },
      'id' => site.posts.docs.select { |post| post.data['lang'] == 'id' }
    }

    add_sitemap(site)
    add_alternates(site)
  end

  private

  # ref -> { 'en' => url, 'id' => url } for the language switcher and hreflang links.
  def add_alternates(site)
    alternates = {}
    (site.pages + site.posts.docs).each do |item|
      ref = item.data['ref'].to_s
      next if ref.empty?

      alternates[ref] ||= {}
      lang = (item.data['lang'] || 'en').to_s
      alternates[ref][lang] ||= item.url
    end
    site.data['alternates'] = alternates
  end

  def add_sitemap(site)
    all_docs = site.pages + site.posts.docs
    candidates = all_docs.reject do |page|
      page.data['sitemap'] == false ||
        page.data['layout'].to_s.empty? ||
        page.data['permalink'].to_s == '/sitemap.xml'
    end

    entries = candidates.select do |page|
      url = page.url.to_s
      url.end_with?('/') || url.end_with?('.html')
    end

    base = site.config['url'].to_s.sub(%r{/\z}, '')
    today = Time.now.utc.strftime('%Y-%m-%d')

    urls = entries.uniq(&:url).map do |page|
      ref = page.data['ref'].to_s
      alts = {}
      unless ref.empty?
        all_docs.each do |other|
          next unless other.data['ref'].to_s == ref

          other_lang = (other.data['lang'] || 'en').to_s
          alts[other_lang] ||= other.url
        end
      end

      lines = [
        '  <url>',
        "    <loc>#{base}#{page.url}</loc>",
        "    <lastmod>#{page.data['date'] ? page.data['date'].to_s[0, 10] : today}</lastmod>"
      ]
      if alts['en'] && alts['id']
        lines << %(    <xhtml:link rel="alternate" hreflang="en" href="#{base}#{alts['en']}"/>)
        lines << %(    <xhtml:link rel="alternate" hreflang="id" href="#{base}#{alts['id']}"/>)
        lines << %(    <xhtml:link rel="alternate" hreflang="x-default" href="#{base}#{alts['en']}"/>)
      end
      lines << '  </url>'
      lines.join("\n")
    end

    xml = <<~XML
      <?xml version="1.0" encoding="UTF-8"?>
      <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
      #{urls.join("\n")}
      </urlset>
    XML

    site.pages << RezaProjectPage.new(
      site,
      '',
      'sitemap.xml',
      { 'layout' => nil, 'sitemap' => false, 'permalink' => '/sitemap.xml' },
      xml
    )
  end
end
