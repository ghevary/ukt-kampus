import Link from "next/link";
import { Building2, MapPin, BookOpen, ChevronRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { universities, formatRupiahShort } from "@/lib/mock-data";

export default function KampusPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Semua Universitas</h1>
        <p className="mt-2 text-muted-foreground">
          {universities.length} kampus dengan data UKT terverifikasi
        </p>
      </div>

      {/* Filters */}
      <div className="mb-8 flex flex-wrap gap-2">
        <Badge variant="secondary" className="cursor-pointer px-3 py-1.5 hover:bg-chart-2/10">
          Semua
        </Badge>
        <Badge variant="outline" className="cursor-pointer px-3 py-1.5 hover:bg-muted">
          Negeri
        </Badge>
        <Badge variant="outline" className="cursor-pointer px-3 py-1.5 hover:bg-muted">
          Swasta
        </Badge>
        <div className="h-6 w-px bg-border/60 mx-2" />
        <Badge variant="outline" className="cursor-pointer px-3 py-1.5 hover:bg-muted">
          Jawa Tengah
        </Badge>
        <Badge variant="outline" className="cursor-pointer px-3 py-1.5 hover:bg-muted">
          Jawa Barat
        </Badge>
        <Badge variant="outline" className="cursor-pointer px-3 py-1.5 hover:bg-muted">
          Jawa Timur
        </Badge>
        <Badge variant="outline" className="cursor-pointer px-3 py-1.5 hover:bg-muted">
          DI Yogyakarta
        </Badge>
      </div>

      {/* Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {universities.map((uni) => (
          <Link key={uni.slug} href={`/kampus/${uni.slug}`}>
            <Card className="group cursor-pointer border-border/40 transition-all hover:border-chart-2/30 hover:shadow-lg hover:shadow-chart-2/5">
              <CardContent className="p-5">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-chart-1/10 to-chart-3/10">
                      <Building2 className="h-5 w-5 text-chart-2" />
                    </div>
                    <div>
                      <h3 className="font-semibold group-hover:text-chart-2 transition-colors">
                        {uni.fullName}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {uni.name} · {uni.type === "negeri" ? "PTN" : "PTS"}
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1 mt-1" />
                </div>

                <div className="mt-4 grid grid-cols-3 gap-3">
                  <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <MapPin className="h-3.5 w-3.5" />
                    {uni.city}
                  </div>
                  <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <BookOpen className="h-3.5 w-3.5" />
                    {uni.programCount} prodi
                  </div>
                  {uni.accreditation && (
                    <Badge variant="outline" className="text-xs justify-center">
                      {uni.accreditation}
                    </Badge>
                  )}
                </div>

                <div className="mt-4 flex items-center justify-between rounded-xl bg-muted/50 px-3 py-2.5">
                  <div>
                    <p className="text-xs text-muted-foreground">UKT Min</p>
                    <p className="text-sm font-semibold text-green-500">
                      {formatRupiahShort(uni.uktMin)}
                    </p>
                  </div>
                  <div className="text-xs text-muted-foreground">—</div>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground">UKT Max</p>
                    <p className="text-sm font-semibold text-orange-400">
                      {formatRupiahShort(uni.uktMax)}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
