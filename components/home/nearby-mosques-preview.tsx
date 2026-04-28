import Link from "next/link";
import { ArrowRight, CheckCircle, MapPin, Users } from "lucide-react";

import { getFeaturedMosques } from "@/lib/mosques/public";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export async function NearbyMosquesPreview() {
  const mosques = await getFeaturedMosques(3);

  return (
    <Card className="border-border/50">
      <CardHeader className="flex flex-col xs:flex-row items-start xs:items-center justify-between gap-3 xs:gap-4 pb-3 sm:pb-6">
        <div className="min-w-0">
          <CardTitle className="text-lg sm:text-xl font-semibold">Featured Mosques</CardTitle>
          <p className="mt-1 text-xs sm:text-sm text-muted-foreground">
            Live from the verified mosque directory
          </p>
        </div>
        <Link href="/mosques" className="shrink-0">
          <Button variant="ghost" size="sm" className="gap-1 text-primary text-xs sm:text-sm h-8 sm:h-9">
            <span className="hidden xs:inline">View All</span>
            <span className="xs:hidden">All</span>
            <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          </Button>
        </Link>
      </CardHeader>
      <CardContent className="space-y-3 sm:space-y-4">
        {mosques.length === 0 ? (
          <div className="rounded-lg border border-dashed border-border/60 bg-muted/30 p-4 sm:p-6 text-xs sm:text-sm text-muted-foreground">
            No verified mosques are published yet. Visit the directory to explore the latest listings as
            they go live.
          </div>
        ) : (
          mosques.map((mosque) => (
            <Link key={mosque.id} href={`/mosques/${mosque.id}`}>
              <div className="group flex gap-3 sm:gap-4 rounded-lg border border-border/50 bg-muted/30 p-3 sm:p-4 transition-all hover:border-primary/30 hover:bg-muted/50 active:scale-[0.98]">
                <div className="flex h-12 w-12 sm:h-16 sm:w-16 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <MosqueIcon className="h-6 w-6 sm:h-8 sm:w-8" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0 flex-1">
                      <h3 className="flex items-center gap-1.5 sm:gap-2 text-sm sm:text-base font-semibold text-foreground transition-colors group-hover:text-primary">
                        <span className="truncate">{mosque.name}</span>
                        {mosque.is_verified && <CheckCircle className="h-3.5 w-3.5 sm:h-4 sm:w-4 flex-shrink-0 text-primary" />}
                      </h3>
                      <div className="mt-0.5 sm:mt-1 flex items-center gap-1 text-xs sm:text-sm text-muted-foreground">
                        <MapPin className="h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0" />
                        <span className="truncate">
                          {mosque.city}, {mosque.state}
                        </span>
                      </div>
                    </div>
                    <Badge variant="secondary" className="flex-shrink-0 text-xs h-5 sm:h-6">
                      <Users className="mr-1 h-2.5 w-2.5 sm:h-3 sm:w-3" />
                      {mosque.capacity ?? 0}
                    </Badge>
                  </div>
                  <div className="mt-1.5 sm:mt-2 flex flex-wrap gap-1 sm:gap-1.5">
                    {(mosque.facilities ?? []).slice(0, 3).map((facility: string) => (
                      <Badge key={facility} variant="outline" className="text-[10px] sm:text-xs font-normal h-5 sm:h-auto">
                        {facility}
                      </Badge>
                    ))}
                    {(mosque.facilities ?? []).length > 3 && (
                      <Badge variant="outline" className="text-[10px] sm:text-xs font-normal h-5 sm:h-auto">
                        +{(mosque.facilities ?? []).length - 3} more
                      </Badge>
                    )}
                  </div>
                </div>
              </div>
            </Link>
          ))
        )}
      </CardContent>
    </Card>
  );
}

function MosqueIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M12 3c-1.5 2-3 3.5-3 5.5a3 3 0 1 0 6 0c0-2-1.5-3.5-3-5.5z" />
      <path d="M4 21V10a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v11" />
      <path d="M9 21v-4a3 3 0 0 1 6 0v4" />
      <path d="M3 21h18" />
      <path d="M4 10l8-6 8 6" />
    </svg>
  );
}
