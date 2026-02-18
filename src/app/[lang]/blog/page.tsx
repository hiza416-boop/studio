
import Link from "next/link";
import Image from "next/image";
import { getPosts } from "@/lib/blog-posts";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import { getDictionary } from "@/lib/dictionaries";
import { Locale } from "@/i18n-config";
import { Badge } from "@/components/ui/badge";

export default async function BlogPage({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  const dictionary = await getDictionary(lang);
  const posts = getPosts(lang);

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header dictionary={dictionary} lang={lang} />
      <main className="flex-grow pt-32">
        <section className="py-20 lg:py-28">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold text-primary">{dictionary?.blogPage?.title ?? 'Blog'}</h1>
              <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                {dictionary?.blogPage?.subtitle ?? ''}
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post) => (
                <Link key={post.slug} href={`/${lang}/blog/${post.slug}`} className="block group">
                  <Card className="h-full overflow-hidden shadow-lg hover:shadow-xl hover:-translate-y-2 transition-transform duration-300 flex flex-col border-none ring-1 ring-border">
                    <CardHeader className="p-0">
                      <div className="relative h-56 w-full">
                        <Image
                          src={post.image}
                          alt={post.title}
                          fill
                          className="object-cover"
                        />
                      </div>
                    </CardHeader>
                    <CardContent className="p-6 flex flex-col flex-grow">
                      <Badge variant="secondary" className="w-fit mb-2">{post.category}</Badge>
                      <h2 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">{post.title}</h2>
                      <p className="text-muted-foreground text-sm mb-4 flex-grow">{post.description}</p>
                      <div className="text-xs text-muted-foreground mt-auto">
                        <span>{post.date}</span> &middot; <span>{post.readingTime} {dictionary?.blogPost?.readingTimeSuffix ?? 'min'}</span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer dictionary={dictionary?.footer} lang={lang} />
    </div>
  );
}
