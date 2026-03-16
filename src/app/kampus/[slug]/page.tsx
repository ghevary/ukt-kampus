import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Building2, MapPin, BookOpen, Award, ChevronRight, ExternalLink } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  universities,
  programs as allPrograms,
  uktDataByProgram,
  formatRupiah,
  formatRupiahShort,
} from "@/lib/mock-data";

export default async function KampusDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const uni = universities.find((u) => u.slug === slug);
  if (!uni) return notFound();

  const uniPrograms = allPrograms.filter((p) => p.universitySlug === slug);

  // Group by faculty
  const faculties = uniPrograms.reduce<Record<string, typeof uniPrograms>>((acc, prog) => {
    if (!acc[prog.faculty]) acc[prog.faculty] = [];
    acc[prog.faculty].push(prog);
    return acc;
  }, {});

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      {/* Back */}
      <Link href="/kampus">
        <Button variant="ghost" size="sm" className="mb-6 gap-2 text-muted-foreground">
          <ArrowLeft className="h-4 w-4" /> Kembali
        </Button>
      </Link>

      {/* Header */}
      <div className="mb-8 flex items-start gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-chart-1/15 to-chart-3/15">
          <Building2 className="h-7 w-7 text-chart-2" />
        </div>
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">{uni.fullName}</h1>
          <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" /> {uni.city}
            </span>
            <span>·</span>
            <Badge variant="outline">{uni.type === "negeri" ? "PTN" : "PTS"}</Badge>
            {uni.accreditation && <Badge variant="secondary">{uni.accreditation}</Badge>}
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="mb-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          { label: "Program Studi", value: uni.programCount.toString(), icon: BookOpen },
          { label: "UKT Terendah", value: formatRupiahShort(uni.uktMin), icon: Award, color: "text-green-500" },
          { label: "UKT Tertinggi", value: formatRupiahShort(uni.uktMax), icon: Award, color: "text-orange-400" },
          { label: "Kualitas", value: `${uni.qualityScore}/100`, icon: Award, color: "text-chart-2" },
        ].map(({ label, value, icon: Icon, color }) => (
          <Card key={label} className="border-border/40">
            <CardContent className="flex items-center gap-3 p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-muted">
                <Icon className={`h-5 w-5 ${color || "text-chart-2"}`} />
              </div>
              <div>
                <p className={`text-lg font-bold ${color || ""}`}>{value}</p>
                <p className="text-xs text-muted-foreground">{label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Programs by Faculty */}
      {Object.entries(faculties).map(([faculty, progs]) => (
        <div key={faculty} className="mb-8">
          <h2 className="mb-4 text-lg font-semibold">{faculty}</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {progs.map((prog) => {
              const ukt = uktDataByProgram[prog.id];
              const latestYear = ukt ? Math.max(...ukt.map((u) => u.year)) : 0;
              const latestRecords = ukt?.filter((u) => u.year === latestYear) || [];
              const minAmount = latestRecords.length ? Math.min(...latestRecords.map((r) => r.amount)) : 0;
              const maxAmount = latestRecords.length ? Math.max(...latestRecords.map((r) => r.amount)) : 0;

              return (
                <Link key={prog.id} href={`/program/${prog.id}`}>
                  <Card className="group cursor-pointer border-border/40 transition-all hover:border-chart-2/30 hover:shadow-md">
                    <CardContent className="flex items-center justify-between p-4">
                      <div>
                        <h3 className="font-medium group-hover:text-chart-2 transition-colors">
                          {prog.name} · {prog.degree}
                        </h3>
                        <p className="mt-1 text-sm text-muted-foreground">
                          UKT: {minAmount ? formatRupiahShort(minAmount) : "?"} – {maxAmount ? formatRupiahShort(maxAmount) : "?"}
                        </p>
                        <p className="mt-1 text-xs text-muted-foreground">
                          {prog.verified ? (
                            <span className="text-green-500">✓ Verified</span>
                          ) : (
                            <span className="text-yellow-500">⚠ Belum terverifikasi</span>
                          )}{" "}
                          · {prog.dataYear} · {prog.tierCount} golongan
                        </p>
                      </div>
                      <ChevronRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1" />
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      ))}

      {/* Website Link */}
      {uni.website && (
        <div className="mt-8 text-center">
          <a href={uni.website} target="_blank" rel="noopener noreferrer">
            <Button variant="outline" className="gap-2">
              <ExternalLink className="h-4 w-4" /> Kunjungi Website Resmi
            </Button>
          </a>
        </div>
      )}
    </div>
  );
}
