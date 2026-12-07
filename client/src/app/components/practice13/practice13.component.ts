import { Component, OnInit } from '@angular/core';

interface RegionalHub {
  hubId: number;
  hubCode: string;
  cityName: string;
  countryState: string;
  lat: number;
  lon: number;
  coordinatorLead: string;
}

interface PresidentCandidate {
  candidateId: number;
  hubId: number;
  candidateName: string;
  degreeTrack: string;
  manifestoSlogan: string;
  voteCount: number;
}

interface BallotAuditEntry {
  ballotId: number;
  candidateName: string;
  voterLabel: string;
  timestamp: string;
}

interface DiplomaticProject {
  projectId: number;
  hubId: number;
  projectCode: string;
  projectTitle: string;
  budgetUsd: number;
  totalStars: number;
  ratingCount: number;
}

interface ProjectReview {
  reviewId: number;
  projectCode: string;
  reviewerName: string;
  starScore: number;
  comment: string;
}

interface WeatherTelemetry {
  cityLabel: string;
  tempF: number;
  windMph: number;
  windDir: number;
  weatherCode: number;
  observedUtc: string;
}

@Component({
  selector: 'app-practice13',
  templateUrl: './practice13.component.html',
  styleUrls: ['./practice13.component.css']
})
export class Practice13Component implements OnInit {
  activeTab: 'president' | 'ratings' | 'weather' | 'db-schema' = 'president';
  toastMessage = '';

  // Table 1: regional_hubs
  hubs: RegionalHub[] = [
    { hubId: 1, hubCode: 'HUB-NH', cityName: 'Nashua', countryState: 'New Hampshire, USA', lat: 42.7654, lon: -71.4676, coordinatorLead: 'Dr. Marcus Vance' },
    { hubId: 2, hubCode: 'HUB-RO', cityName: 'Constanta', countryState: 'Romania (Black Sea)', lat: 44.1598, lon: 28.6348, coordinatorLead: 'Elena Popescu' },
    { hubId: 3, hubCode: 'HUB-UA', cityName: 'Odesa', countryState: 'Ukraine (Black Sea)', lat: 46.4825, lon: 30.7233, coordinatorLead: 'Taras Kovalenko' },
    { hubId: 4, hubCode: 'HUB-GE', cityName: 'Batumi', countryState: 'Georgia (Black Sea)', lat: 41.6168, lon: 41.6367, coordinatorLead: 'Nino Beridze' }
  ];

  // Table 2: class_president_candidates
  candidates: PresidentCandidate[] = [
    { candidateId: 1, hubId: 1, candidateName: 'Pavan Kumar Borra', degreeTrack: 'MS Computer Science (Rivier)', manifestoSlogan: 'Full-Stack Civic Tech, Open Data & Black Sea Youth Diplomacy', voteCount: 24 },
    { candidateId: 2, hubId: 2, candidateName: 'Elena Popescu', degreeTrack: 'International Mediation Fellow', manifestoSlogan: 'Cross-Border Maritime Corridors & Transparent Grant Governance', voteCount: 19 },
    { candidateId: 3, hubId: 1, candidateName: 'Dr. Marcus Vance', degreeTrack: 'Peace & Conflict Studies Lead', manifestoSlogan: 'Academic Symposiums & Student-Led Community Mediation', voteCount: 15 },
    { candidateId: 4, hubId: 3, candidateName: 'Taras Kovalenko', degreeTrack: 'Environmental Security Cohort', manifestoSlogan: 'Coastal Youth Exchange & Sustainable Port Cooperation', voteCount: 12 }
  ];

  // Table 3: president_ballot_audit
  ballotAuditLog: BallotAuditEntry[] = [
    { ballotId: 104, candidateName: 'Pavan Kumar Borra', voterLabel: 'Rivier MSCS Cohort #1', timestamp: '2026-12-05 15:42:10' },
    { ballotId: 103, candidateName: 'Elena Popescu', voterLabel: 'Constanta Forum Member', timestamp: '2026-12-05 15:30:04' },
    { ballotId: 102, candidateName: 'Dr. Marcus Vance', voterLabel: 'Rivier Faculty Observer', timestamp: '2026-12-05 15:18:51' }
  ];

  voterLabelInput = 'COMP-699-B Student';
  newCandidateName = '';
  newCandidateTrack = 'MS Computer Science';
  newCandidateSlogan = '';
  newCandidateHubId = 1;

  // Table 4: npi_diplomatic_projects
  projects: DiplomaticProject[] = [
    { projectId: 1, hubId: 2, projectCode: 'NPI-101', projectTitle: 'Black Sea Youth Diplomacy & Coding Exchange', budgetUsd: 45000, totalStars: 48, ratingCount: 10 },
    { projectId: 2, hubId: 1, projectCode: 'NPI-102', projectTitle: 'Greater Nashua Community Mediation Clinics', budgetUsd: 14500, totalStars: 39, ratingCount: 8 },
    { projectId: 3, hubId: 3, projectCode: 'NPI-103', projectTitle: 'Humanitarian Maritime Logistics Corridor', budgetUsd: 68000, totalStars: 57, ratingCount: 12 },
    { projectId: 4, hubId: 4, projectCode: 'NPI-104', projectTitle: 'Caucasus-Black Sea Environmental Peace Forum', budgetUsd: 22000, totalStars: 31, ratingCount: 7 }
  ];

  // Table 5: project_rating_reviews
  reviews: ProjectReview[] = [
    { reviewId: 1, projectCode: 'NPI-101', reviewerName: 'Sarah Jenkins', starScore: 5, comment: 'Strong cross-cultural student participation between NH and Romania.' },
    { reviewId: 2, projectCode: 'NPI-103', reviewerName: 'Andrei Ionescu', starScore: 5, comment: 'Critical maritime telemetry and humanitarian coordination.' },
    { reviewId: 3, projectCode: 'NPI-102', reviewerName: 'Rivier Peace Guild', starScore: 5, comment: 'Practical de-escalation training for local Nashua leaders.' }
  ];

  selectedRatingStars: { [projectId: number]: number } = { 1: 5, 2: 5, 3: 5, 4: 5 };
  reviewerNameInput = 'COMP-699-B Reviewer';
  reviewCommentInput = '';

  // Weather API State
  selectedWeatherHubId = 1;
  weatherLoading = false;
  weatherError = '';
  weatherResult: WeatherTelemetry | null = null;

  // PHP & SQL Repository Assets
  repoAssets = [
    {
      title: '1. Test MySQL Connection (index.html Button)',
      filename: 'test_mysql_connection_PB.php',
      path: 'assets/practice13/test_mysql_connection_PB.php',
      tag: 'MySQLi Diagnostic',
      desc: 'Verifies live database connectivity and row counts across all 5 relational tables.'
    },
    {
      title: '2. Vote President of This Class (PHP + SP)',
      filename: 'vote_class_president_PB.php',
      path: 'assets/practice13/vote_class_president_PB.php',
      tag: 'sp_CastClassPresidentVote',
      desc: 'Executes stored procedure ballot updates and renders real-time election shares.'
    },
    {
      title: '3. Voting & 5-Star Project Rating (PHP + SP)',
      filename: 'voting_rating_projects_PB.php',
      path: 'assets/practice13/voting_rating_projects_PB.php',
      tag: 'sp_SubmitProjectRating',
      desc: 'Records 1–5 star ratings and review comments into normalized MySQL tables.'
    },
    {
      title: '4. Ask for Weather REST API (PHP)',
      filename: 'ask_weather_api_PB.php',
      path: 'assets/practice13/ask_weather_api_PB.php',
      tag: 'Open-Meteo JSON',
      desc: 'Server-side REST JSON weather fetcher for Nashua and Black Sea diplomatic hubs.'
    },
    {
      title: '5. 5-Table MySQL Schema & 4 Stored Procedures',
      filename: 'practice13_npi_db.sql',
      path: 'assets/practice13/practice13_npi_db.sql',
      tag: '5 Tables + 4 Procedures',
      desc: 'Complete DDL/DML script with Foreign Keys and stored procedures for MySQL Workbench.'
    }
  ];

  ngOnInit(): void {
    this.askForWeather();
  }

  getHubName(hubId: number): string {
    const h = this.hubs.find(x => x.hubId === hubId);
    return h ? `${h.cityName} (${h.hubCode})` : 'Nashua';
  }

  get sortedCandidates(): PresidentCandidate[] {
    return [...this.candidates].sort((a, b) => b.voteCount - a.voteCount);
  }

  get totalVotesCast(): number {
    return this.candidates.reduce((sum, c) => sum + c.voteCount, 0);
  }

  castPresidentVote(cand: PresidentCandidate): void {
    cand.voteCount++;
    const label = this.voterLabelInput.trim() || 'COMP-699-B Student';
    this.ballotAuditLog.unshift({
      ballotId: 101 + this.ballotAuditLog.length,
      candidateName: cand.candidateName,
      voterLabel: label,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19)
    });
    this.showToast(`✓ Ballot cast for ${cand.candidateName} (CALL sp_CastClassPresidentVote(${cand.candidateId}, '${label}')).`);
  }

  nominateCandidate(): void {
    if (!this.newCandidateName.trim() || !this.newCandidateSlogan.trim()) return;
    const nextId = Math.max(...this.candidates.map(c => c.candidateId)) + 1;
    this.candidates.push({
      candidateId: nextId,
      hubId: Number(this.newCandidateHubId),
      candidateName: this.newCandidateName.trim(),
      degreeTrack: this.newCandidateTrack.trim() || 'MSCS Candidate',
      manifestoSlogan: this.newCandidateSlogan.trim(),
      voteCount: 1
    });
    this.showToast(`✓ Added nominee ${this.newCandidateName.trim()} to class_president_candidates.`);
    this.newCandidateName = '';
    this.newCandidateSlogan = '';
  }

  getAvgStars(proj: DiplomaticProject): number {
    return proj.ratingCount > 0 ? Math.round((proj.totalStars / proj.ratingCount) * 100) / 100 : 0;
  }

  submitProjectRating(proj: DiplomaticProject): void {
    const stars = Number(this.selectedRatingStars[proj.projectId] || 5);
    const reviewer = this.reviewerNameInput.trim() || 'COMP-699-B Reviewer';
    const comment = this.reviewCommentInput.trim() || `Rated ${stars}/5 stars via Practice 13 UI.`;

    proj.totalStars += stars;
    proj.ratingCount++;
    this.reviews.unshift({
      reviewId: this.reviews.length + 1,
      projectCode: proj.projectCode,
      reviewerName: reviewer,
      starScore: stars,
      comment
    });
    this.reviewCommentInput = '';
    this.showToast(`✓ Saved ${stars}★ review for ${proj.projectCode} (CALL sp_SubmitProjectRating(${proj.projectId}, ...)).`);
  }

  async askForWeather(): Promise<void> {
    const hub = this.hubs.find(h => h.hubId === Number(this.selectedWeatherHubId)) || this.hubs[0];
    this.weatherLoading = true;
    this.weatherError = '';
    try {
      const api = `https://api.open-meteo.com/v1/forecast?latitude=${hub.lat}&longitude=${hub.lon}&current_weather=true&temperature_unit=fahrenheit&windspeed_unit=mph`;
      const res = await fetch(api);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      const cw = data.current_weather;
      this.weatherResult = {
        cityLabel: `${hub.cityName}, ${hub.countryState}`,
        tempF: cw.temperature,
        windMph: cw.windspeed,
        windDir: cw.winddirection,
        weatherCode: cw.weathercode,
        observedUtc: cw.time
      };
    } catch {
      this.weatherError = 'Unable to fetch live Open-Meteo data. Please check your internet connection.';
    } finally {
      this.weatherLoading = false;
    }
  }

  weatherIcon(code: number): string {
    if (code === 0) return '☀️ Clear Sky';
    if (code <= 3) return '⛅ Partly Cloudy';
    if (code <= 48) return '🌫️ Fog / Mist';
    if (code <= 67) return '🌧️ Rain';
    if (code <= 77) return '❄️ Snow';
    return '⛈️ Stormy';
  }

  private showToast(msg: string): void {
    this.toastMessage = msg;
    setTimeout(() => (this.toastMessage = ''), 4000);
  }
}
