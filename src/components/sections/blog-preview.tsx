import Link from 'next/link';
import Image from 'next/image';
import { getPosts } from '@/lib/blog-posts';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Locale } from '@/i18n-config';

const BlogPreview = ({ dictionary, lang }: { dictionary: any, lang: Locale }) => {
  const latestPosts = getPosts(lang).slice(0, 3);

  return (
    <section id="blog" className="py-20 lg:py-28 bg-white dark:bg-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-12">
            <div className="text-left">
                <h2 className="text-3xl md:text-4xl font-bold text-primary">{dictionary.title}</h2>
                <p className="mt-4 text-lg text-muted-foreground max-w-2xl">
                    {dictionary.subtitle}
                </p>
            </div>
            <Button asChild variant="outline">
                <Link href={`/${lang}/blog`}>
                    {dictionary.viewAll} <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
            </Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {latestPosts.map((post) => (
            <Link key={post.slug} href={`/${lang}/blog/${post.slug}`} className="block group">
              <Card className="h-full overflow-hidden shadow-lg hover:shadow-xl hover:-translate-y-2 transition-transform duration-300 flex flex-col">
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
                    <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">{post.title}</h3>
                    <p className="text-muted-foreground text-sm mb-4 flex-grow">{post.description}</p>
                    <div className="text-xs text-muted-foreground mt-auto">
                        <span>{post.date}</span> &middot; <span>{post.readingTime} {dictionary.readingTimeSuffix}</span>
                    </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogPreview;
