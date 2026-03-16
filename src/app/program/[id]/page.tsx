import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, GraduationCap, CheckCircle, TrendingUp, Layers, Calendar } from "lucide-react";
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
  programs,
  uktDataByProgram,
  getMockPrediction,
  formatRupiah,
  formatRupiahShort,
} from "@/lib/mock-data";
import { UKTChartWrapper } from "@/components/UKTChartWrapper";

export default async function ProgramDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const program = programs.find((p) => p.id === id);
  if (!program) return notFound();

  const history = uktDataByProgram[id] || [];
  const predictions = getMockPrediction(id, 3) || [];
  const latestYear = history.length ? Math.max(...history.map((r) => r.year)) : 0;
  const latestRecords = history.filter((r) => r.year === latestYear);
  const minAmount = latestRecords.length ? Math.min(...latestRecords.map((r) => r.amount)) : 0;
  const maxAmount = latestRecords.length ? Math.max(...latestRecords.map((r) => r.amount)) : 0;
  const tierCount = latestRecords.length;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      {/* Back */}
      <Link href={`/kampus/${program.universitySlug}`}>
        <Button variant="ghost" size="sm" className="mb-6 gap-2 text-muted-foreground">
          <ArrowLeft className="h-4 w-4" /> {program.universityName}
        </Button>
      </Link>

      {/* Header */}
      <div className="mb-8 flex items-start gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-chart-1/15 to-chart-3/15">
          <GraduationCap className="h-7 w-7 text-chart-2" />
        </div>
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">{program.name}</h1>
          <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            <span>{program.degree}</span>
            <span>·</span>
            <span>{program.faculty}</span>
            {program.verified && (
              <Badge variant="secondary" className="gap-1 text-green-500">
                <CheckCircle className="h-3 w-3" /> Verified
              </Badge>
            )}
          </div>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
        <Card className="border-border/40">
          <CardContent className="flex items-center gap-3 p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-500/10">
              <TrendingUp className="h-5 w-5 text-green-500" />
            </div>
            <div>
              <p className="text-lg font-bold text-green-500">
                {minAmount ? formatRupiahShort(minAmount) : "-"}
              </p>
              <p className="text-xs text-muted-foreground">UKT Gol. 1</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border/40">
          <CardContent className="flex items-center gap-3 p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-400/10">
              <TrendingUp className="h-5 w-5 text-orange-400" />
            </div>
            <div>
              <p className="text-lg font-bold text-orange-400">
                {maxAmount ? formatRupiahShort(maxAmount) : "-"}
              </p>
              <p className="text-xs text-muted-foreground">UKT Gol. {tierCount}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border/40">
          <CardContent className="flex items-center gap-3 p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-chart-2/10">
              <Layers className="h-5 w-5 text-chart-2" />
            </div>
            <div>
              <p className="text-lg font-bold">{tierCount}</p>
              <p className="text-xs text-muted-foreground">Golongan</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border/40">
          <CardContent className="flex items-center gap-3 p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-chart-4/10">
              <Calendar className="h-5 w-5 text-chart-4" />
            </div>
            <div>
              <p className="text-lg font-bold">{program.dataYear}</p>
              <p className="text-xs text-muted-foreground">Data Terkini</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* UKT Chart */}
      {history.length > 0 && (
        <div className="mb-8">
          <UKTChartWrapper
            history={history}
            predictions={predictions}
            tierCount={program.tierCount}
          />
        </div>
      )}

      {/* UKT Detail Table */}
      <Card className="mb-8 border-border/40">
        <CardHeader>
          <CardTitle className="text-lg">
            Rincian UKT per Golongan — {latestYear}/{latestYear + 1}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-16">Gol</TableHead>
                <TableHead>Label</TableHead>
                <TableHead className="text-right">Per Semester</TableHead>
                <TableHead className="text-right">Estimasi 8 Semester</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {latestRecords
                .sort((a, b) => a.tier - b.tier)
                .map((record) => (
                  <TableRow key={record.tier}>
                    <TableCell className="font-medium">{record.tier}</TableCell>
                    <TableCell className="text-muted-foreground">
                      {record.tierLabel || "-"}
                    </TableCell>
                    <TableCell className="text-right font-medium">
                      {formatRupiah(record.amount)}
                    </TableCell>
                    <TableCell className="text-right text-muted-foreground">
                      {formatRupiah(record.amount * 8)}
                    </TableCell>
                  </TableRow>
                ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Prediction Table */}
      {predictions.length > 0 && (
        <Card className="border-border/40">
          <CardHeader>
            <CardTitle className="text-lg">
              Prediksi UKT — Gol. 1 & Gol. {tierCount}
            </CardTitle>
            <p className="text-sm text-muted-foreground">
              Berdasarkan 60% tren historis + 40% inflasi BI
            </p>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Tahun</TableHead>
                  <TableHead>Golongan</TableHead>
                  <TableHead className="text-right">Prediksi / Semester</TableHead>
                  <TableHead className="text-right">Estimasi 8 Semester</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {predictions
                  .filter((p) => p.tier === 1 || p.tier === tierCount)
                  .sort((a, b) => a.year - b.year || a.tier - b.tier)
                  .map((pred) => (
                    <TableRow key={`${pred.year}-${pred.tier}`}>
                      <TableCell className="font-medium">{pred.academicYear}</TableCell>
                      <TableCell>Gol. {pred.tier}</TableCell>
                      <TableCell className="text-right font-medium">
                        {formatRupiah(pred.amount)}
                      </TableCell>
                      <TableCell className="text-right text-muted-foreground">
                        {formatRupiah(pred.amount * 8)}
                      </TableCell>
                    </TableRow>
                  ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}

      {/* Source */}
      <p className="mt-6 text-center text-sm text-muted-foreground">
        📄 Sumber: Data resmi universitas · Diverifikasi: Jan 2025
      </p>
    </div>
  );
}
