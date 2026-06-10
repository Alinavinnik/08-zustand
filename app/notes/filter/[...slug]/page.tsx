import {
  HydrationBoundary,
  QueryClient,
  dehydrate,
} from "@tanstack/react-query";

import { fetchNotes } from "@/lib/api";
import Notes from "./Notes.client";
import { Metadata } from "next";

interface NotesPageProps {
  params: Promise<{ slug: string[] }>;
}

export async function generateMetadata({
  params,
}: NotesPageProps): Promise<Metadata> {
  const { slug } = await params;

  return {
    title: `${slug}`,
    description: `View all notes tagged with ${slug}.`,
    openGraph: {
      title: `${slug}`,
      description: `View all notes tagged with ${slug}.`,
      url: "https://08-zustand-nine-psi.vercel.app/notes/filter/",
      images: [
        {
          url: "https://ac.goit.global/fullstack/react/notehub-og-meta.jpg",
          width: 1200,
          height: 630,
          alt: `${slug}`,
        },
      ],
    },
  };
}

async function NotesPage({ params }: NotesPageProps) {
  const queryClient = new QueryClient();
  const res = (await params).slug;
  const currentTag = res?.[0] ?? "all";
  const tag = currentTag === "all" ? undefined : currentTag;

  await queryClient.prefetchQuery({
    queryKey: ["notes", tag],
    queryFn: () => fetchNotes("", 1, tag),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <Notes tag={currentTag} />
    </HydrationBoundary>
  );
}

export default NotesPage;
