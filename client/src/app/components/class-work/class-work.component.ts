import { Component } from '@angular/core';

interface Delegate {
  id: string;
  name: string;
  region: string;
  organization: string;
  role: 'Keynote Speaker' | 'Mediator' | 'Youth Delegate' | 'Observer';
  confirmed: boolean;
}

interface Initiative {
  code: string;
  title: string;
  region: string;
  leadCoordinator: string;
  grossGrant: number;
  status: 'Active' | 'Planning' | 'Completed';
}

interface Workshop {
  id: number;
  topic: string;
  facilitator: string;
  venue: string;
  date: string;
  mode: 'Hybrid' | 'Virtual' | 'In-Person';
  capacity: number;
  enrolled: number;
}

interface CodeAsset {
  title: string;
  filename: string;
  path: string;
  tag: string;
  description: string;
  previewCode: string;
}

@Component({
  selector: 'app-class-work',
  templateUrl: './class-work.component.html',
  styleUrls: ['./class-work.component.css']
})
export class ClassWorkComponent {
  activeTab: 'files' | 'delegates' | 'grants' | 'workshops' = 'files';
  selectedCodePreview: CodeAsset | null = null;
  copiedSuccess = false;

  // Interactive Filters & Form States
  delegateRegionFilter: string = 'ALL';
  newDelegateName: string = '';
  newDelegateRegion: string = 'United States (NH)';
  newDelegateOrg: string = '';
  newDelegateRole: 'Keynote Speaker' | 'Mediator' | 'Youth Delegate' | 'Observer' = 'Youth Delegate';

  // Interactive Grant Overhead Rate (Default 8% matching PHP script)
  adminRatePercent: number = 8;

  // 1. PHP Programs (Matches PeaceDelegates_PB.php, PeaceGrantCalculator_PB.php, WorkshopAvailability_PB.php)
  phpPrograms: CodeAsset[] = [
    {
      title: '1. Conference Delegate Registry & Filter',
      filename: 'PeaceDelegates_PB.php',
      path: 'assets/classwork/PeaceDelegates_PB.php',
      tag: 'PHP 8.x • Associative Arrays',
      description: 'Stores registered Black Sea & Nashua delegates in associative arrays, filters confirmed attendees, and renders a sanitized HTML table.',
      previewCode: `<?php
// Student Name: Pavan Kumar Borra | COMP-699-B
$delegates = [
    ["id" => "DEL-01", "name" => "Elena Popescu", "region" => "Romania (Black Sea)", "role" => "Mediator", "confirmed" => true],
    ["id" => "DEL-02", "name" => "Dr. Marcus Vance", "region" => "United States (NH)", "role" => "Keynote Speaker", "confirmed" => true],
    ["id" => "DEL-03", "name" => "Taras Kovalenko", "region" => "Ukraine (Black Sea)", "role" => "Youth Delegate", "confirmed" => true],
    ["id" => "DEL-04", "name" => "Sarah Jenkins", "region" => "United States (NH)", "role" => "Observer", "confirmed" => false]
];
$confirmedCount = count(array_filter($delegates, fn($d) => $d['confirmed']));
echo "Confirmed Delegates: " . $confirmedCount;
?>`
    },
    {
      title: '2. Peace Grant & Budget Calculator',
      filename: 'PeaceGrantCalculator_PB.php',
      path: 'assets/classwork/PeaceGrantCalculator_PB.php',
      tag: 'PHP 8.x • Financial Functions',
      description: 'Computes gross regional grants, applies an 8% administrative logistics overhead deduction, and calculates net deployed funds.',
      previewCode: `<?php
// Student Name: Pavan Kumar Borra | COMP-699-B
$adminRate = 0.08;
function calculateNetGrant($gross, $rate) {
    $overhead = $gross * $rate;
    return ["overhead" => $overhead, "net" => $gross - $overhead];
}
// Example: NPI-101 ($45,000) -> Overhead: $3,600.00 | Net: $41,400.00
?>`
    },
    {
      title: '3. Workshop Seat Capacity Checker',
      filename: 'WorkshopAvailability_PB.php',
      path: 'assets/classwork/WorkshopAvailability_PB.php',
      tag: 'PHP 8.x • Conditional Logic',
      description: 'Evaluates live workshop enrollment counts against venue seat capacities and outputs Open, Filling Fast, or Full alerts.',
      previewCode: `<?php
// Student Name: Pavan Kumar Borra | COMP-699-B
function getSeatStatus($capacity, $enrolled) {
    $remaining = $capacity - $enrolled;
    if ($remaining <= 0) return "FULL (Waitlist Only)";
    if ($remaining <= 10) return "FILLING FAST ($remaining left)";
    return "OPEN ($remaining seats available)";
}
?>`
    }
  ];

  // 2. SQL Schemas (Matches PeaceDelegates_PB.sql, PeaceInitiatives_PB.sql, MediationWorkshops_PB.sql)
  sqlPrograms: CodeAsset[] = [
    {
      title: '1. Peace Delegates Relational Table',
      filename: 'PeaceDelegates_PB.sql',
      path: 'assets/classwork/PeaceDelegates_PB.sql',
      tag: 'MySQL • peace_delegates',
      description: 'Creates the peace_delegates table with ENUM committee roles, UNIQUE email constraints, and regional verification queries.',
      previewCode: `CREATE TABLE peace_delegates (
    delegate_id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(120) UNIQUE NOT NULL,
    country_region VARCHAR(80) NOT NULL,
    organization VARCHAR(120) NOT NULL,
    committee_role ENUM('Keynote Speaker', 'Mediator', 'Youth Delegate', 'Observer') DEFAULT 'Observer',
    registration_date DATE NOT NULL,
    is_confirmed BOOLEAN DEFAULT TRUE
);`
    },
    {
      title: '2. Regional Initiatives & Grants Table',
      filename: 'PeaceInitiatives_PB.sql',
      path: 'assets/classwork/PeaceInitiatives_PB.sql',
      tag: 'MySQL • peace_initiatives',
      description: 'Tracks regional Black Sea and Southern NH peacebuilding projects, DECIMAL(10,2) budgets, and GROUP BY funding aggregations.',
      previewCode: `CREATE TABLE peace_initiatives (
    initiative_id INT AUTO_INCREMENT PRIMARY KEY,
    project_code VARCHAR(20) UNIQUE NOT NULL,
    project_title VARCHAR(150) NOT NULL,
    target_region VARCHAR(80) NOT NULL,
    lead_coordinator VARCHAR(100) NOT NULL,
    allocated_budget DECIMAL(10, 2) NOT NULL,
    status ENUM('Planning', 'Active', 'Completed') DEFAULT 'Active',
    start_date DATE NOT NULL
);`
    },
    {
      title: '3. Mediation Workshops Schedule Table',
      filename: 'MediationWorkshops_PB.sql',
      path: 'assets/classwork/MediationWorkshops_PB.sql',
      tag: 'MySQL • mediation_workshops',
      description: 'Manages training schedules, delivery modes (Hybrid/Virtual/In-Person), and computes remaining seat capacity dynamically.',
      previewCode: `CREATE TABLE mediation_workshops (
    workshop_id INT AUTO_INCREMENT PRIMARY KEY,
    topic VARCHAR(150) NOT NULL,
    facilitator VARCHAR(100) NOT NULL,
    venue VARCHAR(120) NOT NULL,
    session_date DATETIME NOT NULL,
    max_capacity INT NOT NULL,
    enrolled_count INT DEFAULT 0,
    delivery_mode ENUM('In-Person', 'Hybrid', 'Virtual') DEFAULT 'Hybrid'
);`
    }
  ];

  // Live Interactive Data Mirrors
  delegates: Delegate[] = [
    { id: 'DEL-01', name: 'Elena Popescu', region: 'Romania (Black Sea)', organization: 'Bucharest Civic Forum', role: 'Mediator', confirmed: true },
    { id: 'DEL-02', name: 'Dr. Marcus Vance', region: 'United States (NH)', organization: 'Rivier University Peace Guild', role: 'Keynote Speaker', confirmed: true },
    { id: 'DEL-03', name: 'Taras Kovalenko', region: 'Ukraine (Black Sea)', organization: 'Odesa Maritime Youth Coalition', role: 'Youth Delegate', confirmed: true },
    { id: 'DEL-04', name: 'Nino Beridze', region: 'Georgia (Black Sea)', organization: 'Batumi Conflict Resolution Center', role: 'Mediator', confirmed: true },
    { id: 'DEL-05', name: 'Sarah Jenkins', region: 'United States (NH)', organization: 'Greater Nashua Interfaith Council', role: 'Observer', confirmed: false }
  ];

  initiatives: Initiative[] = [
    { code: 'NPI-101', title: 'Black Sea Youth Diplomacy Exchange', region: 'Black Sea Basin', leadCoordinator: 'Elena Popescu', grossGrant: 45000, status: 'Active' },
    { code: 'NPI-102', title: 'Nashua Community Mediation Workshops', region: 'Southern NH', leadCoordinator: 'Sarah Jenkins', grossGrant: 12500, status: 'Completed' },
    { code: 'NPI-103', title: 'Cross-Border Maritime Dialogue', region: 'Romania / Bulgaria', leadCoordinator: 'Taras Kovalenko', grossGrant: 68000, status: 'Active' },
    { code: 'NPI-104', title: 'Academic Conflict Resolution Symposium', region: 'Rivier Campus', leadCoordinator: 'Dr. Marcus Vance', grossGrant: 18000, status: 'Planning' }
  ];

  workshops: Workshop[] = [
    { id: 1, topic: 'De-escalation & Active Listening in Civic Disputes', facilitator: 'Dr. Marcus Vance', venue: 'Rivier University - Memorial Hall', date: 'Nov 18, 2026', mode: 'Hybrid', capacity: 50, enrolled: 42 },
    { id: 2, topic: 'Black Sea Geopolitical History & Peace Frameworks', facilitator: 'Nino Beridze', venue: 'Online Zoom Auditorium', date: 'Nov 22, 2026', mode: 'Virtual', capacity: 150, enrolled: 118 },
    { id: 3, topic: 'Youth Leadership & Cross-Cultural Negotiation', facilitator: 'Elena Popescu', venue: 'Nashua Public Library - Theater', date: 'Dec 03, 2026', mode: 'In-Person', capacity: 40, enrolled: 40 },
    { id: 4, topic: 'Grant Writing for Grassroots Peace Organizations', facilitator: 'Sarah Jenkins', venue: 'Rivier University - Benoit Hall', date: 'Dec 10, 2026', mode: 'Hybrid', capacity: 30, enrolled: 15 }
  ];

  // Computed Getters
  get filteredDelegates(): Delegate[] {
    if (this.delegateRegionFilter === 'ALL') return this.delegates;
    if (this.delegateRegionFilter === 'BLACK_SEA') {
      return this.delegates.filter(d => d.region.includes('Black Sea'));
    }
    return this.delegates.filter(d => d.region.includes('United States'));
  }

  get confirmedDelegatesCount(): number {
    return this.delegates.filter(d => d.confirmed).length;
  }

  get totalGrossGrants(): number {
    return this.initiatives.reduce((sum, item) => sum + item.grossGrant, 0);
  }

  get totalOverheadAmount(): number {
    return this.totalGrossGrants * (this.adminRatePercent / 100);
  }

  get totalNetGrants(): number {
    return this.totalGrossGrants - this.totalOverheadAmount;
  }

  // Interactive Methods
  openCodeModal(asset: CodeAsset): void {
    this.selectedCodePreview = asset;
    this.copiedSuccess = false;
  }

  closeCodeModal(): void {
    this.selectedCodePreview = null;
  }

  copySnippet(code: string): void {
    navigator.clipboard.writeText(code);
    this.copiedSuccess = true;
    setTimeout(() => (this.copiedSuccess = false), 2000);
  }

  addDelegate(): void {
    if (!this.newDelegateName.trim() || !this.newDelegateOrg.trim()) return;
    const nextNum = (this.delegates.length + 1).toString().padStart(2, '0');
    this.delegates.unshift({
      id: `DEL-${nextNum}`,
      name: this.newDelegateName.trim(),
      region: this.newDelegateRegion,
      organization: this.newDelegateOrg.trim(),
      role: this.newDelegateRole,
      confirmed: true
    });
    this.newDelegateName = '';
    this.newDelegateOrg = '';
  }

  toggleConfirmation(delegate: Delegate): void {
    delegate.confirmed = !delegate.confirmed;
  }

  reserveSeat(workshop: Workshop): void {
    if (workshop.enrolled < workshop.capacity) {
      workshop.enrolled++;
    }
  }

  getSeatStatus(w: Workshop): { label: string; badgeClass: string } {
    const remaining = w.capacity - w.enrolled;
    if (remaining <= 0) {
      return { label: 'FULL (Waitlist Only)', badgeClass: 'badge-danger' };
    } else if (remaining <= 10) {
      return { label: `FILLING FAST (${remaining} left)`, badgeClass: 'badge-warning' };
    }
    return { label: `OPEN (${remaining} seats left)`, badgeClass: 'badge-success' };
  }
}
