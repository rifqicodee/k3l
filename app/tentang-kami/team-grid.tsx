"use client";

import { TEAM } from "@/lib/data/content";
import { avatarPlaceholder, photoPlaceholder } from "@/lib/placeholder";
import { RevealGroup, RevealItem } from "@/components/animated/reveal";
import ProfileCard from "@/components/animated/profile-card";

const contactMember = (name: string) => {
  const subject = encodeURIComponent(`Halo tim K3L Hub — pesan untuk ${name}`);
  window.location.href = `mailto:contact@k3lhub.id?subject=${subject}`;
};

export function TeamGrid() {
  return (
    <RevealGroup
      className="flex flex-wrap items-start justify-center gap-6"
      stagger={0.06}
    >
      {TEAM.map((member) => {
        // `image` kosong → tampilkan placeholder inisial (bukan foto stok).
        const photo = member.image?.trim();
        const imageUrl = photo || photoPlaceholder(member.name);
        const miniUrl = photo || avatarPlaceholder(member.name);

        return (
          <RevealItem key={member.id} className="flex justify-center">
            <ProfileCard
              avatarUrl={imageUrl}
              miniAvatarUrl={miniUrl}
              name={member.name}
              title={member.role}
              handle={member.nim}
              status="Aktif"
              statusColor="#4a7233"
              contactText="Kontak"
              onContactClick={() => contactMember(member.name)}
              theme="light"
              radius={18}
              tiltStrength={10}
              className="drop-shadow-sm"
            />
          </RevealItem>
        );
      })}
    </RevealGroup>
  );
}
