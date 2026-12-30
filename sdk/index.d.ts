import type { Company, InterviewQuestions, JobMarket, PostingCheck, Salary, SalaryIndex } from './schemas.js';

export type { Company, InterviewQuestions, JobMarket, PostingCheck, Salary, SalaryIndex };

/** Answers fixed examples and counts nothing. */
export const TEST_KEY: string;

export class JobMentisError extends Error {
    status: number;
    /** Stable code for your program, or null when the firewall answered. */
    code: string | null;
    /** Seconds to wait, or null. */
    retryAfter: number | null;
}

export class JobMentis {
    /** `apiKey` defaults to the JOBMENTIS_API_KEY environment variable. */
    constructor(options?: { apiKey?: string; origin?: string; fetch?: typeof fetch });
    /** The roles and countries that have a figure: all of them, or a page with `limit` and `cursor`. */
    listSalaries(page?: { limit?: number; cursor?: string | null }): Promise<SalaryIndex>;
    /** What a role pays in a country. Read `basis` before you quote a figure. */
    getSalary(role: string, country: string): Promise<Salary>;
    /** What employers ask for and show, in the postings JobMentis reads. */
    getJobMarket(): Promise<JobMarket>;
    /** How one employer hires, by id or exact name. */
    getCompany(company: string): Promise<Company>;
    /** Three practice questions for a company and role. */
    getInterviewQuestions(company: string, role: string): Promise<InterviewQuestions>;
    /** Whether a job is still open, and the risk signals in its posting. */
    checkPosting(posting: { title?: string; country?: string } & ({ url: string; text?: string } | { url?: string; text: string })): Promise<PostingCheck>;
}

export interface AgentKey { ok: true; key: string; send_as: string; calls_a_day: number; ends_at: string; for_more: string }

/** A small key for an AI agent, with no email and no person. Safe to repeat with the same `idempotencyKey`. */
export function registerAgent(options: { agent: string; purpose: string; idempotencyKey?: string; origin?: string; fetch?: typeof fetch }): Promise<AgentKey>;
