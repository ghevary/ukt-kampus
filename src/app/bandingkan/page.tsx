"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import {
  Search,
  X,
  Plus,
  GraduationCap,
  TrendingUp,
  Award,
  MapPin,
  ArrowRight,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  universities as allUniversities,
  programs as allPrograms,
  uktDataByProgram,
  formatRupiah,
  formatRupiahShort,
  MockUniversity,
} from "@/lib/mock-data";

export default function BandingkanPage() {
  const [selected, setSelected] = useState<MockUniversity[]>([]);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [searchOpen]);

  const filteredUniversities = useMemo(() => {
    const q = searchQuery.toLowerCase();
    return allUniversities.filter(
      (u) =>
        !selected.some((s) => s.id === u.id) &&
        (u.name.toLowerCase().includes(q) ||
          u.fullName.toLowerCase().includes(q) ||
          u.city.toLowerCase().includes(q))
    );
  }, [searchQuery, selected]);

  const addUniversity = (uni: MockUniversity) => {
    if (selected.length >= 3) return;
    setSelected((prev) => [...prev, uni]);
    setSearchQuery("");
    if (selected.length >= 2) setSearchOpen(false); // auto-close when 3 selected
  };

  const removeUniversity = (id: string) => {
    setSelected((prev) => prev.filter((u) => u.id !== id));
  };

  // Get common programs across selected universities
  const comparisonData = useMemo(() => {
    if (selected.length < 2) return [];

    // For each selected university, collect its programs with UKT data
    return selected.map((uni) => {
      const progs = allPrograms.filter((p) => p.universitySlug === uni.slug);
      const programsWithUkt = progs.map((prog) => {
        const ukt = uktDataByProgram[prog.id];
        const latestYear = ukt ? Math.max(...ukt.map((u) => u.year)) : 0;
        const latestRecords = ukt?.filter((u) => u.year === latestYear) || [];
        const minAmount = latestRecords.length
          ? Math.min(...latestRecords.map((r) => r.amount))
          : 0;
        const maxAmount = latestRecords.length
          ? Math.max(...latestRecords.map((r) => r.amount))
          : 0;
        return { ...prog, minAmount, maxAmount, tierCount: latestRecords.length };
      });

      return {
        university: uni,
        programs: programsWithUkt,
        avgMin:
          programsWithUkt.filter((p) => p.minAmount > 0).reduce((s, p) => s + p.minAmount, 0) /
          Math.max(programsWithUkt.filter((p) => p.minAmount > 0).length, 1),
        avgMax:
          programsWithUkt.filter((p) => p.maxAmount > 0).reduce((s, p) => s + p.maxAmount, 0) /
          Math.max(programsWithUkt.filter((p) => p.maxAmount > 0).length, 1),
      };
    });
  }, [selected]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Bandingkan Universitas</h1>
        <p className="mt-2 text-muted-foreground">
          Pilih 2–3 kampus untuk membandingkan UKT, kualitas, dan informasi lainnya
        </p>
      </div>

      {/* University Selector */}
      <Card className="mb-8 border-border/40">
        <CardContent className="p-5">
          {/* Selected Universities */}
          <div className="flex flex-wrap items-center gap-2 mb-4">
            {selected.map((uni) => (
              <Badge
                key={uni.id}
                variant="secondary"
                className="gap-1.5 py-2 pl-3 pr-2 text-sm"
              >
                <span className="text-chart-2 font-medium">@{uni.name.toLowerCase()}</span>
                <button
                  onClick={() => removeUniversity(uni.id)}
                  className="ml-1 rounded-full p-0.5 hover:bg-background/50"
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            ))}
            {selected.length < 3 && (
              <button
                onClick={() => setSearchOpen(true)}
                className="flex items-center gap-1.5 rounded-lg border border-dashed border-border/60 px-3 py-2 text-sm text-muted-foreground transition-colors hover:border-chart-2/40 hover:text-chart-2"
              >
                <Plus className="h-3.5 w-3.5" />
                Tambah Kampus {selected.length > 0 && `(${selected.length}/3)`}
              </button>
            )}
          </div>

          {/* Search Dropdown */}
          {searchOpen && (
            <div className="relative">
              <div className="flex items-center gap-2 rounded-xl border border-border/60 bg-muted/30 px-3 py-2">
                <Search className="h-4 w-4 text-muted-foreground" />
                <input
                  ref={inputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari universitas..."
                  className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground/60"
                  onKeyDown={(e) => {
                    if (e.key === "Escape") setSearchOpen(false);
                  }}
                />
                <button onClick={() => setSearchOpen(false)}>
                  <X className="h-4 w-4 text-muted-foreground hover:text-foreground" />
                </button>
              </div>

              {/* Results Grid */}
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {filteredUniversities.map((uni) => (
                  <button
                    key={uni.id}
                    onClick={() => addUniversity(uni)}
                    disabled={selected.length >= 3}
                    className="flex items-center gap-2.5 rounded-xl border border-border/40 bg-card px-3 py-2.5 text-left transition-all hover:border-chart-2/40 hover:bg-chart-2/5 disabled:opacity-50"
                  >
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-chart-1/10 to-chart-3/10">
                      <GraduationCap className="h-4 w-4 text-chart-2" />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium">
                        @{uni.name.toLowerCase()}
                      </p>
                      <p className="truncate text-xs text-muted-foreground">
                        {uni.city}
                      </p>
                    </div>
                  </button>
                ))}
                {filteredUniversities.length === 0 && (
                  <p className="col-span-full py-4 text-center text-sm text-muted-foreground">
                    Tidak ditemukan universitas &quot;{searchQuery}&quot;
                  </p>
                )}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Prompt to select */}
      {selected.length < 2 && (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-muted">
            <GraduationCap className="h-8 w-8 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-semibold">Pilih Minimal 2 Universitas</h3>
          <p className="mt-2 max-w-md text-sm text-muted-foreground">
            Klik &quot;Tambah Kampus&quot; di atas untuk memilih universitas yang ingin kamu bandingkan.
            Maksimal 3 kampus.
          </p>
        </div>
      )}

      {/* Comparison Results */}
      {selected.length >= 2 && comparisonData.length > 0 && (
        <>
          {/* Overview Cards */}
          <div className="mb-8 grid gap-4" style={{ gridTemplateColumns: `repeat(${selected.length}, 1fr)` }}>
            {comparisonData.map(({ university: uni, programs, avgMin, avgMax }) => {
              // Find the best (lowest avgMin) for highlighting
              const isBestValue = avgMin > 0 &&
                avgMin === Math.min(...comparisonData.filter(d => d.avgMin > 0).map(d => d.avgMin));
              const isBestQuality =
                uni.qualityScore === Math.max(...comparisonData.map(d => d.university.qualityScore));

              return (
                <Card
                  key={uni.id}
                  className={`border-border/40 ${
                    isBestValue ? "ring-2 ring-green-500/30" : ""
                  }`}
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-center gap-2">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-chart-1/10 to-chart-3/10">
                        <GraduationCap className="h-5 w-5 text-chart-2" />
                      </div>
                      <div>
                        <CardTitle className="text-base">{uni.name}</CardTitle>
                        <p className="text-xs text-muted-foreground">{uni.city}</p>
                      </div>
                    </div>
                    <div className="mt-2 flex gap-1.5">
                      {isBestValue && (
                        <Badge className="bg-green-500/10 text-green-500 text-xs border-green-500/20">
                          💰 Terjangkau
                        </Badge>
                      )}
                      {isBestQuality && (
                        <Badge className="bg-chart-2/10 text-chart-2 text-xs border-chart-2/20">
                          ⭐ Kualitas Terbaik
                        </Badge>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="rounded-xl bg-muted/50 p-3">
                        <p className="text-xs text-muted-foreground">Kualitas</p>
                        <p className="text-lg font-bold text-chart-2">
                          {uni.qualityScore}<span className="text-xs font-normal">/100</span>
                        </p>
                      </div>
                      <div className="rounded-xl bg-muted/50 p-3">
                        <p className="text-xs text-muted-foreground">Akreditasi</p>
                        <p className="text-lg font-bold">{uni.accreditation}</p>
                      </div>
                    </div>
                    <div className="rounded-xl bg-muted/50 p-3">
                      <p className="text-xs text-muted-foreground mb-1">Rentang UKT</p>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-green-500">
                          {formatRupiahShort(uni.uktMin)}
                        </span>
                        <ArrowRight className="h-3 w-3 text-muted-foreground" />
                        <span className="text-sm font-semibold text-orange-400">
                          {formatRupiahShort(uni.uktMax)}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" /> {uni.city}
                      </span>
                      <span>{uni.programCount} prodi</span>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Comparison Table */}
          <Card className="border-border/40">
            <CardHeader>
              <CardTitle className="text-lg">Perbandingan Detail</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-48">Kriteria</TableHead>
                    {comparisonData.map(({ university }) => (
                      <TableHead key={university.id} className="text-center">
                        {university.name}
                      </TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium">Nama Lengkap</TableCell>
                    {comparisonData.map(({ university }) => (
                      <TableCell key={university.id} className="text-center text-sm">
                        {university.fullName}
                      </TableCell>
                    ))}
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Tipe</TableCell>
                    {comparisonData.map(({ university }) => (
                      <TableCell key={university.id} className="text-center">
                        <Badge variant="outline">{university.type === "negeri" ? "PTN" : "PTS"}</Badge>
                      </TableCell>
                    ))}
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Akreditasi</TableCell>
                    {comparisonData.map(({ university }) => (
                      <TableCell key={university.id} className="text-center font-medium">
                        {university.accreditation}
                      </TableCell>
                    ))}
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Skor Kualitas</TableCell>
                    {comparisonData.map(({ university }) => {
                      const isBest =
                        university.qualityScore ===
                        Math.max(...comparisonData.map((d) => d.university.qualityScore));
                      return (
                        <TableCell
                          key={university.id}
                          className={`text-center font-bold ${isBest ? "text-chart-2" : ""}`}
                        >
                          {university.qualityScore}/100
                        </TableCell>
                      );
                    })}
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">UKT Terendah</TableCell>
                    {comparisonData.map(({ university }) => {
                      const isLowest =
                        university.uktMin ===
                        Math.min(...comparisonData.map((d) => d.university.uktMin));
                      return (
                        <TableCell
                          key={university.id}
                          className={`text-center font-medium ${isLowest ? "text-green-500" : ""}`}
                        >
                          {formatRupiah(university.uktMin)}
                        </TableCell>
                      );
                    })}
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">UKT Tertinggi</TableCell>
                    {comparisonData.map(({ university }) => {
                      const isLowest =
                        university.uktMax ===
                        Math.min(...comparisonData.map((d) => d.university.uktMax));
                      return (
                        <TableCell
                          key={university.id}
                          className={`text-center font-medium ${isLowest ? "text-green-500" : "text-orange-400"}`}
                        >
                          {formatRupiah(university.uktMax)}
                        </TableCell>
                      );
                    })}
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Kota</TableCell>
                    {comparisonData.map(({ university }) => (
                      <TableCell key={university.id} className="text-center">
                        {university.city}
                      </TableCell>
                    ))}
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Jumlah Prodi</TableCell>
                    {comparisonData.map(({ university }) => (
                      <TableCell key={university.id} className="text-center font-medium">
                        {university.programCount}
                      </TableCell>
                    ))}
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Programs Comparison */}
          <Card className="mt-6 border-border/40">
            <CardHeader>
              <CardTitle className="text-lg">Program Studi Tersedia</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${selected.length}, 1fr)` }}>
                {comparisonData.map(({ university, programs }) => (
                  <div key={university.id}>
                    <h4 className="mb-3 text-sm font-semibold text-muted-foreground">
                      {university.name}
                    </h4>
                    <div className="space-y-2">
                      {programs.map((prog) => (
                        <div
                          key={prog.id}
                          className="rounded-xl border border-border/40 p-3 transition-colors hover:bg-muted/30"
                        >
                          <p className="text-sm font-medium">{prog.name}</p>
                          <p className="text-xs text-muted-foreground">{prog.degree}</p>
                          {prog.minAmount > 0 && (
                            <div className="mt-2 flex items-center justify-between text-xs">
                              <span className="text-green-500">
                                {formatRupiahShort(prog.minAmount)}
                              </span>
                              <span className="text-muted-foreground">–</span>
                              <span className="text-orange-400">
                                {formatRupiahShort(prog.maxAmount)}
                              </span>
                            </div>
                          )}
                        </div>
                      ))}
                      {programs.length === 0 && (
                        <p className="text-sm text-muted-foreground">
                          Belum ada data prodi
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}
