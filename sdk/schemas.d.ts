// Generated from /openapi.json. Do not edit.

export type SalaryIndex = {
    /** How to credit the data */
    attribution: string;
    roles: Array<{
        /** Role id */
        id: string;
        /** English name */
        name: string;
        /** Ids of the countries with a figure */
        countries: Array<string>;
    }>;
    countries: Array<{
        /** Id used in addresses */
        id: string;
        /** English name */
        name: string;
    }>;
    /** Send it as cursor to get the next page. Null when there is none */
    next_cursor: string | null;
};

export type Salary = {
    role: {
        /** Id used in addresses */
        id: string;
        /** English name */
        name: string;
    };
    country: {
        /** Id used in addresses */
        id: string;
        /** English name */
        name: string;
    };
    /** ISO 4217 code */
    currency: string;
    period: "year";
    gross: true;
    /** p50 is the median */
    percentiles: {
        p25: number;
        p50: number;
        p75: number;
        p90: number;
    };
    /** official_statistics: published by a national statistics body, named in source. regional_estimate: modelled by JobMentis, not an official figure. */
    basis: "official_statistics" | "regional_estimate";
    /** Null for an estimate */
    source: {
        /** Publisher */
        name: string;
        /** Where it is published */
        url: string;
        /** The period the figures describe */
        reference_period: string;
        occupation: {
            /** Code in the source */
            code: string;
            /** Name in the source */
            name: string;
        };
        /** Other role ids the source counts in the same occupation, so they have the same published figures */
        same_figure_for: Array<string>;
        /** Percentiles the source did not publish, estimated by JobMentis. The others are the published figures. */
        estimated_percentiles: Array<string>;
        /** The source caps its top figures, so the highest percentiles are a minimum */
        top_coded: boolean;
        /** Show this with the figure when present */
        licence_notice: string | null;
    } | null;
    /** Date */
    updated_at: string;
    /** The page to link when you quote the figure */
    page_url: string;
    /** How to credit the data */
    attribution: string;
};

export type JobMarket = {
    /** What the figures stand for */
    describes: string;
    skills: {
        /** The day the postings were counted */
        as_of: string;
        /** Postings behind the figures */
        postings: number;
        /** Employers behind the figures */
        employers: number;
        /** Only postings in this language are read for skills */
        language: string;
        /** Most asked for first */
        most_requested: Array<{
            /** Skill */
            name: string;
            /** Postings that ask for it */
            asked_percent: number;
            /** Postings that list it as a must-have */
            must_have_percent: number;
        }>;
        /** Postings that ask for any AI skill */
        ai_skills_percent: number;
        ai_skills_by_role: Array<{
            role: {
                /** Id used in addresses */
                id: string;
                /** English name */
                name: string;
            };
            /** Postings for this role */
            postings: number;
            /** Those that ask for an AI skill */
            percent: number;
        }>;
        years_of_experience: {
            /** Postings that name a number of years as a must-have */
            must_have_percent: number;
            /** The median they ask for */
            median_years: number;
        };
        degree: {
            /** Postings that list a degree as a must-have */
            must_have_percent: number;
            /** Those among them that accept equivalent experience */
            of_those_accept_experience_instead_percent: number;
        };
    };
    pay_shown: {
        /** The day the postings were counted */
        as_of: string;
        /** Postings behind the figures */
        postings: number;
        /** Employers behind the figures */
        employers: number;
        /** Countries with enough postings to say something */
        by_country: Array<{
            country: {
                /** ISO 3166-1 code */
                code: string;
                /** English name */
                name: string;
            };
            /** Postings in this country */
            postings: number;
            /** Employers behind the figures */
            employers: number;
            /** Postings that state the pay */
            percent: number;
        }>;
    };
    place_of_work: {
        /** The day the postings were counted */
        as_of: string;
        /** Postings behind the figures */
        postings: number;
        /** Fully remote */
        remote_percent: number;
        /** Hybrid */
        hybrid_percent: number;
        /** On site */
        on_site_percent: number;
        /** Countries with enough postings to say something */
        by_country: Array<{
            country: {
                /** ISO 3166-1 code */
                code: string;
                /** English name */
                name: string;
            };
            /** Postings in this country */
            postings: number;
            /** Fully remote */
            remote_percent: number;
            /** Hybrid */
            hybrid_percent: number;
            /** On site */
            on_site_percent: number;
        }>;
    };
    time_open: {
        /** The day the postings were counted */
        as_of: string;
        /** Postings behind the figures */
        postings: number;
        /** Employers behind the figures */
        employers: number;
        /** Half of the postings have been open longer. This is the age of what is open, not the time it takes to hire */
        median_days: number;
        /** Open for more than 30 days */
        over_30_days_percent: number;
        /** Open for more than 90 days */
        over_90_days_percent: number;
        /** Countries with enough postings to say something */
        by_country: Array<{
            country: {
                /** ISO 3166-1 code */
                code: string;
                /** English name */
                name: string;
            };
            /** Postings in this country */
            postings: number;
            /** Employers behind the figures */
            employers: number;
            /** Half of the postings have been open longer. This is the age of what is open, not the time it takes to hire */
            median_days: number;
            /** Open for more than 30 days */
            over_30_days_percent: number;
            /** Open for more than 90 days */
            over_90_days_percent: number;
        }>;
    };
    page_urls: {
        /** Page for skills, pay_shown and place_of_work */
        skills_pay_and_place: string;
        /** Page for time_open */
        time_open: string;
    };
    /** How to credit the data */
    attribution: string;
};

export type Company = {
    /** Id used in addresses */
    id: string;
    /** Name */
    name: string;
    /** Industry */
    industry: string;
    /** Country of the head office, when known */
    headquarters: string | null;
    hiring_system: {
        /** named: we can say which system it uses. own_system: it built its own. not_disclosed: we do not say which, which does not mean it has none */
        status: "named" | "own_system" | "not_disclosed";
        /** The system, such as Workday */
        name: string | null;
        /** Our guide to applying through it */
        guide_url: string | null;
    };
    /** Copied from the employer's own pages. Null when we found nothing there */
    employer_says: {
        stages: Array<{
            /** Stage */
            name: string;
            /** What the employer says about it */
            description: string | null;
        }>;
        /** How long it takes */
        timeline: string | null;
        /** When you can apply again */
        reapplying: string | null;
        /** What it says to candidates */
        statement: string | null;
        sources: Array<{
            /** The employer's page */
            url: string;
            /** The day we read it */
            read_on: string;
        }>;
    } | null;
    /** The rounds JobMentis prepares people for in one role. This is our preparation, not a statement by the employer */
    practice_rounds: {
        role: {
            /** Id used in addresses */
            id: string;
            /** English name */
            name: string;
        };
        rounds: Array<{
            /** Round */
            name: string;
            /** What it tests */
            about: string;
        }>;
    };
    /** Role ids that work in the questions address */
    roles_with_questions: Array<{
        /** Id used in addresses */
        id: string;
        /** English name */
        name: string;
    }>;
    /** The day this last changed */
    updated_at: string | null;
    /** The page to link */
    page_url: string;
    /** How to credit the data */
    attribution: string;
};

export type InterviewQuestions = {
    company: {
        /** Id used in addresses */
        id: string;
        /** English name */
        name: string;
    };
    role: {
        /** Id used in addresses */
        id: string;
        /** English name */
        name: string;
    };
    questions: Array<{
        /** Kind of question, such as behavioral */
        type: string;
        /** The question */
        question: string;
    }>;
    /** What these questions are. Keep it with them */
    note: string;
    /** The page to link */
    page_url: string;
    /** How to credit the data */
    attribution: string;
};

export type PostingCheck = {
    /** risk_score: there is enough to score. signals_only: signals, no score. closed: the posting is no longer live at the source. scam_warning: signs of recruitment fraud. not_checked: summary says what to send instead */
    result: "risk_score" | "signals_only" | "closed" | "scam_warning" | "not_checked";
    /** The finding in one or two sentences */
    summary: string;
    /** Null unless result is risk_score */
    risk: {
        /** 0 to 100, higher is riskier */
        score: number;
        /** How to read the score */
        band: "low" | "elevated" | "high";
        /** 0 to 100: how much of the check we could run */
        confidence: number;
    } | null;
    /** Facts that weigh more than a score, such as a closed posting */
    notices: Array<string>;
    /** Risk signals found. An empty list is a thin result, not a clean bill of health: see checks */
    signals: Array<string>;
    checks: {
        /** Checks we could run on this posting */
        ran: number;
        /** Checks there are */
        of: number;
    };
    /** What the finding rests on. Null when nothing was checked */
    evidence: {
        /** verified: checked against the employer's own job board */
        level: "verified" | "partial" | "text_only";
        /** In words */
        meaning: string;
    } | null;
    /** False when we do not read the language of the posting, so its words were not scored */
    language_read: boolean;
    /** The page to link */
    page_url: string;
    /** How to credit the data */
    attribution: string;
};
