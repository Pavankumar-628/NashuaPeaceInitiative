import { Component, OnInit } from '@angular/core';

export interface CodingClubMember {
  id: string;
  name: string;
  track: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  hours: number;
  active: boolean;
  projectsCompleted: number;
}

export interface PhpLessonProgram {
  title: string;
  filename: string;
  path: string;
  lessonTag: string;
  description: string;
  phpSource: string;
}

export interface HumanitarianVessel {
  callsign: string;
  vessel: string;
  port: string;
  cargoTons: number;
  fuelPct: number;
  weatherIdx: number;
}

@Component({
  selector: 'app-practice11',
  templateUrl: './practice11.component.html',
  styleUrls: ['./practice11.component.css']
})
export class Practice11Component implements OnInit {
  activeTab: 'coding-club' | 'php-repo' | 'cipher' | 'fleet-audit' = 'coding-club';

  // =========================================================================
  // MODULE 1: LESSON 2 PHP CODING-CLUB (INTERACTIVE ROSTER & ANALYTICS)
  // =========================================================================
  members: CodingClubMember[] = [
    { id: 'CC-101', name: 'Elena Popescu', track: 'Cyber-Diplomacy & OSINT', level: 'Advanced', hours: 42, active: true, projectsCompleted: 5 },
    { id: 'CC-102', name: 'Taras Kovalenko', track: 'Maritime GIS Mapping', level: 'Intermediate', hours: 28, active: true, projectsCompleted: 3 },
    { id: 'CC-103', name: 'Nino Beridze', track: 'Full-Stack Peace Portals', level: 'Advanced', hours: 55, active: true, projectsCompleted: 7 },
    { id: 'CC-104', name: 'Sarah Jenkins', track: 'Data Analytics & Grants', level: 'Beginner', hours: 14, active: false, projectsCompleted: 1 },
    { id: 'CC-105', name: 'Dr. Marcus Vance', track: 'Cyber-Diplomacy & OSINT', level: 'Advanced', hours: 64, active: true, projectsCompleted: 8 }
  ];

  searchQuery = '';
  levelFilter: 'ALL' | 'Beginner' | 'Intermediate' | 'Advanced' = 'ALL';
  sortBy: 'hours' | 'name' | 'projects' = 'hours';

  // Form Inputs for Adding New Member
  newMemberName = '';
  newMemberTrack = 'Full-Stack Peace Portals';
  newMemberLevel: 'Beginner' | 'Intermediate' | 'Advanced' = 'Beginner';
  newMemberHours = 10;
  toastMessage = '';

  // =========================================================================
  // MODULE 2: PHP LESSON 2 & PRACTICE 11 SOURCE REPOSITORY
  // =========================================================================
  selectedProgram: PhpLessonProgram | null = null;
  copiedFlag = false;

  phpPrograms: PhpLessonProgram[] = [
    {
      title: '1. Lesson 2 PHP: Coding-Club Portal',
      filename: 'coding_club_PB.php',
      path: 'assets/practice11/coding_club_PB.php',
      lessonTag: 'Lesson 2 PHP • $_POST & Arrays',
      description: 'Core Lesson 2 PHP coding-club exercise adapted to the NPI Youth Tech-Diplomacy Guild with POST form handling, XSS sanitization, and dynamic roster table.',
      phpSource: `<?php
// Lesson 2 PHP: Coding-Club Portal (Pavan Kumar Borra)
if ($_SERVER["REQUEST_METHOD"] === "POST" && !empty($_POST["member_name"])) {
    $newName = htmlspecialchars(trim($_POST["member_name"]));
    $newTrack = htmlspecialchars(trim($_POST["skill_track"]));
    $newLevel = htmlspecialchars(trim($_POST["experience_level"]));
    $newHours = max(1, intval($_POST["weekly_hours"]));
    $clubMembers[] = [
        "id" => "CC-" . (101 + count($clubMembers)),
        "name" => $newName, "track" => $newTrack,
        "level" => $newLevel, "hours" => $newHours, "active" => true
    ];
}
$totalHours = array_sum(array_column($clubMembers, "hours"));
?>`
    },
    {
      title: '2. Diplomatic Cipher & SHA-256 Signer',
      filename: 'diplomatic_cipher_PB.php',
      path: 'assets/practice11/diplomatic_cipher_PB.php',
      lessonTag: 'PHP 8 • String & Crypto Functions',
      description: 'Encodes Black Sea diplomatic dispatches using modular Caesar shift arithmetic and computes SHA-256 cryptographic integrity digests.',
      phpSource: `<?php
// Diplomatic Dispatch Cipher & SHA-256 Digest (Pavan Kumar Borra)
function caesarShift($text, $shift) {
    $result = "";
    $shift = (($shift % 26) + 26) % 26;
    for ($i = 0; $i < strlen($text); $i++) {
        $ch = $text[$i];
        if (ctype_upper($ch)) $result .= chr(((ord($ch) - 65 + $shift) % 26) + 65);
        elseif (ctype_lower($ch)) $result .= chr(((ord($ch) - 97 + $shift) % 26) + 97);
        else $result .= $ch;
    }
    return $result;
}
$sha256Digest = hash('sha256', $message);
?>`
    },
    {
      title: '3. Black Sea Fleet Telemetry Audit',
      filename: 'blacksea_fleet_audit_PB.php',
      path: 'assets/practice11/blacksea_fleet_audit_PB.php',
      lessonTag: 'PHP 8 • Risk Scoring Matrix',
      description: 'Audits humanitarian aid vessels across Constanta, Odesa, Batumi, and Varna using weighted fuel-to-weather readiness algorithms.',
      phpSource: `<?php
// Black Sea Humanitarian Vessel Readiness Audit (Pavan Kumar Borra)
function evaluateReadiness($fuel, $weather) {
    $score = ($fuel * 0.7) + ((10 - $weather) * 3);
    if ($score >= 75) return ["status" => "CLEARED", "score" => round($score, 1)];
    if ($score >= 55) return ["status" => "CAUTION", "score" => round($score, 1)];
    return ["status" => "HOLD IN PORT", "score" => round($score, 1)];
}
?>`
    }
  ];

  // =========================================================================
  // MODULE 3: DIPLOMATIC CIPHER & SHA-256 HASH ENGINE
  // =========================================================================
  cipherInput = 'Black Sea Maritime Corridor Summit Confirmed for November 2026.';
  cipherShift = 5;
  cipherMode: 'encode' | 'decode' = 'encode';
  sha256Hash = 'Computing SHA-256 digest...';

  // =========================================================================
  // MODULE 4: BLACK SEA FLEET READINESS SIMULATOR
  // =========================================================================
  vessels: HumanitarianVessel[] = [
    { callsign: 'NPI-MV-01', vessel: 'MV Danubia Relief', port: 'Constanta, RO', cargoTons: 420, fuelPct: 88, weatherIdx: 2 },
    { callsign: 'NPI-MV-02', vessel: 'SS Odesa Hope', port: 'Odesa, UA', cargoTons: 610, fuelPct: 54, weatherIdx: 7 },
    { callsign: 'NPI-MV-03', vessel: 'MV Batumi Star', port: 'Batumi, GE', cargoTons: 310, fuelPct: 92, weatherIdx: 3 },
    { callsign: 'NPI-MV-04', vessel: 'RV Varna Beacon', port: 'Varna, BG', cargoTons: 280, fuelPct: 41, weatherIdx: 6 }
  ];

  ngOnInit(): void {
    this.updateSha256Hash();
  }

  // Computed Getters for Coding-Club Analytics
  get filteredMembers(): CodingClubMember[] {
    return this.members
      .filter(m => {
        const matchesLevel = this.levelFilter === 'ALL' || m.level === this.levelFilter;
        const q = this.searchQuery.toLowerCase().trim();
        const matchesQuery = !q || m.name.toLowerCase().includes(q) || m.track.toLowerCase().includes(q) || m.id.toLowerCase().includes(q);
        return matchesLevel && matchesQuery;
      })
      .sort((a, b) => {
        if (this.sortBy === 'hours') return b.hours - a.hours;
        if (this.sortBy === 'projects') return b.projectsCompleted - a.projectsCompleted;
        return a.name.localeCompare(b.name);
      });
  }

  get totalCodingHours(): number {
    return this.members.reduce((acc, m) => acc + m.hours, 0);
  }

  get activeMembersCount(): number {
    return this.members.filter(m => m.active).length;
  }

  get topContributor(): CodingClubMember {
    return [...this.members].sort((a, b) => b.hours - a.hours)[0];
  }

  // Actions: Coding-Club
  registerMember(): void {
    if (!this.newMemberName.trim()) return;
    const nextId = `CC-${101 + this.members.length}`;
    this.members.unshift({
      id: nextId,
      name: this.newMemberName.trim(),
      track: this.newMemberTrack,
      level: this.newMemberLevel,
      hours: Math.max(1, Number(this.newMemberHours) || 5),
      active: true,
      projectsCompleted: 1
    });
    this.showToast(`Registered ${this.newMemberName.trim()} (${nextId}) into ${this.newMemberTrack}.`);
    this.newMemberName = '';
    this.newMemberHours = 10;
  }

  incrementHours(member: CodingClubMember, delta: number): void {
    member.hours = Math.max(0, member.hours + delta);
  }

  toggleMemberStatus(member: CodingClubMember): void {
    member.active = !member.active;
  }

  exportRosterCsv(): void {
    const header = 'ID,Name,Track,Level,Hours,Projects,Status\n';
    const rows = this.members
      .map(m => `${m.id},"${m.name}","${m.track}",${m.level},${m.hours},${m.projectsCompleted},${m.active ? 'Active' : 'Inactive'}`)
      .join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'NPI_CodingClub_Roster.csv';
    link.click();
    URL.revokeObjectURL(url);
    this.showToast('Exported NPI_CodingClub_Roster.csv');
  }

  // Actions: Cipher & SHA-256
  get transformedCipherText(): string {
    const effectiveShift = this.cipherMode === 'encode' ? this.cipherShift : -this.cipherShift;
    const shift = ((effectiveShift % 26) + 26) % 26;
    return this.cipherInput.replace(/[a-zA-Z]/g, (ch) => {
      const base = ch <= 'Z' ? 65 : 97;
      return String.fromCharCode(((ch.charCodeAt(0) - base + shift) % 26) + base);
    });
  }

  async updateSha256Hash(): Promise<void> {
    if (typeof crypto !== 'undefined' && crypto.subtle) {
      const encoder = new TextEncoder();
      const data = encoder.encode(this.cipherInput);
      const hashBuffer = await crypto.subtle.digest('SHA-256', data);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      this.sha256Hash = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    }
  }

  // Actions: Fleet Telemetry
  getVesselReadiness(v: HumanitarianVessel): { score: number; status: string; badgeClass: string } {
    const score = Math.round(((v.fuelPct * 0.7) + ((10 - v.weatherIdx) * 3)) * 10) / 10;
    if (score >= 75) return { score, status: 'CLEARED', badgeClass: 'badge-green' };
    if (score >= 55) return { score, status: 'CAUTION', badgeClass: 'badge-amber' };
    return { score, status: 'HOLD IN PORT', badgeClass: 'badge-red' };
  }

  get totalCargoTons(): number {
    return this.vessels.reduce((sum, v) => sum + v.cargoTons, 0);
  }

  // Modal & Clipboard Helpers
  openCodeModal(prog: PhpLessonProgram): void {
    this.selectedProgram = prog;
    this.copiedFlag = false;
  }

  closeCodeModal(): void {
    this.selectedProgram = null;
  }

  copyCode(text: string): void {
    navigator.clipboard.writeText(text);
    this.copiedFlag = true;
    setTimeout(() => (this.copiedFlag = false), 2000);
  }

  private showToast(msg: string): void {
    this.toastMessage = msg;
    setTimeout(() => (this.toastMessage = ''), 3500);
  }
}
