import Link from "next/link";
import { Search, GraduationCap, TrendingUp, Building2, ArrowRight, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { universities, programs, uktDataByProgram, formatRupiah, formatRupiahShort } from "@/lib/mock-data";

export default function LandingPage() {
  const popularPrograms = programs.slice(0, 6);

  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border/40">
        {/* Background Gradient */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-0 h-[600px] w-[800px] -translate-x-1/2 rounded-full bg-gradient-to-br from-chart-1/8 via-chart-2/5 to-chart-3/8 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-[400px] w-[400px] rounded-full bg-chart-4/5 blur-3xl" />
        </div>

        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:py-36">
          <div className="mx-auto max-w-3xl text-center">
            <Badge variant="secondary" className="mb-6 px-4 py-1.5 text-xs font-medium">
              ✨ Data UKT dari sumber resmi universitas
            </Badge>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Transparansi{" "}
              <span className="bg-gradient-to-r from-chart-1 to-chart-3 bg-clip-text text-transparent">
                Biaya Kuliah
              </span>{" "}
              Indonesia
            </h1>
            <p className="mt-6 text-lg text-muted-foreground sm:text-xl">
              Bandingkan UKT, prediksi biaya masa depan, dan temukan prodi yang sesuai budget kamu
              — semua dari data resmi universitas.
            </p>

            {/* Search Bar */}
            <div className="mx-auto mt-10 max-w-xl">
              <div className="flex items-center gap-2 rounded-2xl border border-border/60 bg-card/80 p-2 shadow-lg shadow-black/5 backdrop-blur-sm transition-all focus-within:border-chart-2/40 focus-within:shadow-chart-2/10">
                <Search className="ml-3 h-5 w-5 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Cari universitas atau program studi..."
                  className="flex-1 bg-transparent px-2 py-2.5 text-sm outline-none placeholder:text-muted-foreground/60"
                />
                <Button className="rounded-xl bg-gradient-to-r from-chart-1 to-chart-3 px-6 hover:opacity-90">
                  Cari
                </Button>
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-muted-foreground">
                <span>Populer:</span>
                {["Informatika", "Kedokteran", "Hukum", "Teknik Sipil"].map((q) => (
                  <Badge key={q} variant="outline" className="cursor-pointer transition-colors hover:bg-muted">
                    {q}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="mx-auto mt-16 grid max-w-3xl grid-cols-3 gap-8 text-center">
            {[
              { icon: Building2, label: "Universitas", value: "48+" },
              { icon: GraduationCap, label: "Program Studi", value: "500+" },
              { icon: TrendingUp, label: "Data UKT", value: "10.000+" },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label}>
                <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-muted">
                  <Icon className="h-5 w-5 text-chart-2" />
                </div>
                <p className="text-2xl font-bold">{value}</p>
                <p className="text-sm text-muted-foreground">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Programs */}
      <section id="popular" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="mb-10 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">Prodi Populer</h2>
            <p className="mt-2 text-muted-foreground">
              Program studi dengan data UKT terlengkap
            </p>
          </div>
          <Link href="/kampus">
            <Button variant="outline" className="gap-2">
              Lihat Semua <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {popularPrograms.map((prog) => {
            const ukt = uktDataByProgram[prog.id];
            const latestYear = ukt ? Math.max(...ukt.map((u) => u.year)) : 0;
            const latestRecords = ukt?.filter((u) => u.year === latestYear) || [];
            const minAmount = latestRecords.length
              ? Math.min(...latestRecords.map((r) => r.amount))
              : 0;
            const maxAmount = latestRecords.length
              ? Math.max(...latestRecords.map((r) => r.amount))
              : 0;

            return (
              <Link key={prog.id} href={`/program/${prog.id}`}>
                <Card className="group cursor-pointer border-border/40 transition-all hover:border-chart-2/30 hover:shadow-lg hover:shadow-chart-2/5">
                  <CardContent className="p-5">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-chart-1/10 to-chart-3/10">
                            <GraduationCap className="h-4 w-4 text-chart-2" />
                          </div>
                          <Badge variant="secondary" className="text-xs">
                            {prog.universityName}
                          </Badge>
                        </div>
                        <h3 className="mt-3 font-semibold group-hover:text-chart-2 transition-colors">
                          {prog.name}
                        </h3>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {prog.degree} · {prog.city}
                        </p>
                      </div>
                      <ChevronRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1" />
                    </div>

                    <div className="mt-4 flex items-center justify-between rounded-xl bg-muted/50 px-3 py-2.5">
                      <div>
                        <p className="text-xs text-muted-foreground">UKT Terendah</p>
                        <p className="text-sm font-semibold text-green-500">
                          {minAmount ? formatRupiahShort(minAmount) : "-"}
                        </p>
                      </div>
                      <div className="h-8 w-px bg-border/60" />
                      <div className="text-right">
                        <p className="text-xs text-muted-foreground">UKT Tertinggi</p>
                        <p className="text-sm font-semibold text-orange-400">
                          {maxAmount ? formatRupiahShort(maxAmount) : "-"}
                        </p>
                      </div>
                    </div>

                    {prog.verified && (
                      <p className="mt-3 text-xs text-muted-foreground">
                        ✓ Verified · {prog.dataYear} · {prog.tierCount} golongan
                      </p>
                    )}
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border/40">
        <div className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6">
          <p className="text-sm text-muted-foreground">
            Data bersumber dari situs resmi universitas · EduCost.id © 2025
          </p>
        </div>
      </section>
    </div>
  );
}
