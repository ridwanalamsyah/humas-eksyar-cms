"use client";

import { isSuperAdminEmail } from "@/lib/auth/admins";
import Link from "next/link";
import { signOut } from "next-auth/react";
import {
  LogOut,
  ChevronRight,
  Palette,
  Tag,
  Users as UsersIcon,
  Globe,
  Inbox,
  BarChart3,
  Camera,
  BookOpen,
} from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { Avatar } from "@/components/common/avatar";
import { Button } from "@/components/ui/button";
import { Pill } from "@/components/common/pill";
import { ROLE_LABEL, type Member } from "@/lib/data/types";

interface Props {
  member: Member;
}


export function SettingsPanels({ member }: Props) {

  const emailLower = (member.email || "").toLowerCase();
  const isSuperAdmin = isSuperAdminEmail(emailLower);
  const canManage =
    member.role === "admin" ||
    member.role === "sekjen" ||
    member.role === "ketua_divisi" ||
    member.role === "pengurus" ||
    isSuperAdmin;

  const groups: { label: string; items: LinkItem[] }[] = [
    {
      label: "Website",
      items: [
        { href: "/settings/website", icon: Globe, title: "Isi website prodi", desc: "Beranda, akademik, kegiatan, dosen, layanan" },
        { href: "/settings/formulir", icon: Inbox, title: "Kotak masuk", desc: "Kiriman formulir dan pendaftaran" },
        { href: "/settings/skripsi", icon: BookOpen, title: "Direktori skripsi", desc: "Data untuk Cek Judul" },
        { href: "/content/instagram", icon: Camera, title: "Instagram", desc: "Ubah unggahan jadi berita" },
      ],
    },
    {
      label: "Redaksi & tim",
      items: [
        { href: "/settings/members", icon: UsersIcon, title: "Anggota & peran", desc: "Tambah anggota, atur akses" },
        { href: "/settings/rubrics", icon: Tag, title: "Rubrik konten", desc: "Kategori tulisan" },
        { href: "/settings/branding", icon: Palette, title: "Identitas konten", desc: "Nama, penutup caption, tagar" },
        { href: "/settings/kinerja", icon: BarChart3, title: "Laporan", desc: "Pengunjung, unduh data, cadangan" },
      ],
    },
  ];

  return (
    <div className="mt-4 space-y-6">
      <GlassCard variant="thick" className="p-5">
        <div className="flex flex-wrap items-center gap-4">
          <Avatar member={member} size={56} />
          <div className="min-w-0 flex-1">
            <p className="font-display text-lg font-semibold tracking-tight">
              {member.name}
            </p>
            <p className="truncate text-[13px] text-foreground/65">{member.email}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <Pill tone="brand">{ROLE_LABEL[member.role] ?? member.role}</Pill>
              <Pill>Angkatan {member.angkatan}</Pill>
            </div>
          </div>
          <div className="flex w-full shrink-0 gap-1 border-t border-foreground/[0.07] pt-3 sm:w-auto sm:border-0 sm:pt-0">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/profile/edit">Ubah profil</Link>
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => signOut({ redirectTo: "/login" })}
            >
              <LogOut className="size-3.5" strokeWidth={1.75} /> Keluar
            </Button>
          </div>
        </div>
      </GlassCard>

      {canManage && (
        <div className="grid gap-6 md:grid-cols-2">
          {groups.map((g) => (
            <section key={g.label}>
              <h2 className="mb-2 px-1 text-[12px] font-medium uppercase tracking-wide text-foreground/55">
                {g.label}
              </h2>
              <GlassCard className="divide-y divide-foreground/[0.07] overflow-hidden p-0 dark:divide-white/[0.07]">
                {g.items.map((it) => (
                  <AdminLink key={it.href} {...it} />
                ))}
              </GlassCard>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}

type LinkItem = {
  href: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  title: string;
  desc: string;
};

function AdminLink({ href, icon: Icon, title, desc }: LinkItem) {
  return (
    <Link
      href={href}
      className="group flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-brand-500/5"
    >
      <Icon className="size-4 shrink-0 text-brand-600 dark:text-brand-300" strokeWidth={1.75} />
      <span className="min-w-0 flex-1">
        <span className="block text-[14px] font-medium leading-tight">{title}</span>
        <span className="block truncate text-[12.5px] text-foreground/60">{desc}</span>
      </span>
      <ChevronRight className="size-4 text-foreground/40 transition-transform group-hover:translate-x-0.5" strokeWidth={1.75} />
    </Link>
  );
}
