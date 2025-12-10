import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getPostBySlug, getPosts } from "@/lib/blog-posts";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import { getDictionary } from "@/lib/dictionaries";
import { i18n, type Locale } from "@/i18n-config";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft } from "lucide-react";

export async function generateStaticParams() {
  const posts = getPosts('ca'); // We can use any locale, slugs are the same
  const allParams = i18n.locales.flatMap((lang) => 
    posts.map((post) => ({
      lang: lang,
      slug: post.slug,
    }))
  );
  return allParams;
}

export default async function BlogPostPage({ params: { lang, slug } }: { params: { lang: Locale, slug: string } }) {
  const dictionary = await getDictionary(lang);
  const post = getPostBySlug(slug, lang);

  if (!post) {
    notFound();
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header dictionary={dictionary.header} lang={lang} />
      <main className="flex-grow pt-20">
        <article className="py-20 lg:py-28">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
            <div className="mb-8">
              <Link href={`/${lang}/blog`} className="inline-flex items-center gap-2 text-primary hover:underline">
                <ArrowLeft size={16} />
                {dictionary.blogPost.backToBlog}
              </Link>
            </div>
            
            <header className="mb-8">
              <Badge variant="secondary" className="mb-2">{post.category}</Badge>
              <h1 className="text-3xl md:text-5xl font-bold text-primary leading-tight">{post.title}</h1>
              <p className="mt-4 text-lg text-muted-foreground">{post.description}</p>
              <div className="text-sm text-muted-foreground mt-4">
                <span>{post.date}</span> &middot; <span>{post.readingTime} {dictionary.blogPost.readingTimeSuffix}</span>
              </div>
            </header>

            <div className="relative h-64 md:h-96 w-full mb-8 rounded-lg overflow-hidden">
              <Image
                src={post.image}
                alt={post.title}
                fill
                className="object-cover"
                priority
              />
            </div>
            
            <div 
              className="prose prose-lg dark:prose-invert max-w-full"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />

          </div>
        </article>
      </main>
      <Footer dictionary={dictionary.footer} />
    </div>
  );
}

// Add prose styles to globals.css if they are not there
// You might need to install @tailwindcss/typography
// In globals.css:
/*
@layer base {
  .prose {
    @apply text-foreground;
  }
  .prose h1, .prose h2, .prose h3, .prose h4, .prose h5, .prose h6 {
    @apply text-primary;
  }
  .prose a {
    @apply text-secondary;
  }
  .prose strong {
    @apply text-foreground;
  }
  .prose blockquote {
    @apply border-l-primary;
  }
}
*/
