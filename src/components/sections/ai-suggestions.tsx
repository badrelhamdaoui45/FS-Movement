"use client";

import { useState } from 'react';
import { suggestTrendingContent, type TrendingContentSuggestionOutput } from '@/ai/flows/suggest-trending-content';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Loader2, Wand2 } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';

export default function AiSuggestions() {
  const [suggestions, setSuggestions] = useState<TrendingContentSuggestionOutput | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSuggestContent = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await suggestTrendingContent();
      setSuggestions(result);
    } catch (e) {
      setError('Failed to get suggestions. Please try again later.');
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="ai-suggestions" className="w-full py-12 md:py-24 lg:py-32 bg-card border-y">
      <div className="container px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <Wand2 className="mx-auto h-12 w-12 text-primary" />
          <h2 className="mt-4 font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            AI-Powered Content Ideas
          </h2>
          <p className="mt-4 text-muted-foreground md:text-xl/relaxed">
            Stuck on what to post? Let our AI suggest trending topics in sports and urban arts to keep your content fresh and engaging.
          </p>
          <Button onClick={handleSuggestContent} disabled={loading} size="lg" className="mt-8">
            {loading ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Wand2 className="mr-2 h-5 w-5" />
                Suggest Content Now
              </>
            )}
          </Button>
        </div>

        {error && (
          <Alert variant="destructive" className="mt-8 mx-auto max-w-2xl">
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {suggestions && suggestions.suggestions.length > 0 && (
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {suggestions.suggestions.map((suggestion, index) => (
              <Card key={index} className="flex flex-col">
                <CardHeader>
                  <CardTitle>{suggestion.title}</CardTitle>
                  <CardDescription>{suggestion.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow" />
                <CardFooter className="flex justify-between items-center">
                  <Badge variant="secondary">{suggestion.category}</Badge>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-muted-foreground">Relevance</span>
                    <div className="w-16 h-2 rounded-full bg-muted">
                        <div className="h-2 rounded-full bg-primary" style={{width: `${suggestion.relevance * 100}%`}}/>
                    </div>
                  </div>
                </CardFooter>
              </Card>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
