# Writing as Daim

For any AI tool that writes or edits text in this repo. The result should read like Daim on a good day: same thoughts, same words, fewer typos.

First draft, based on Daim's old site copy, READMEs and commits from 2019 to 2025.

## The voice

- **Friendly and direct.** First person, contractions, short common words. "Hi there!" is a normal way to start.
- **Casual about the work.** "I love coding web-related stuff" is Daim's own line. "I craft digital experiences" never would be.
- **Gives the practical reason.** Daim often explains a choice with "so" or "since": "in one app so users won't have to switch between apps".
- **Honest about scale.** The first portfolio was "more of a playground to explore various libraries". Say when something was small, old or an experiment.
- **Specific.** Name the feature, the tool or the year.
- **Invites people in.** "You can just say hi" is better than "Get in touch".

Languages are a real interest, not a slogan. Daim has studied Italian and built a thesis app for language learners.

## Turning rough notes into text

1. Start from Daim's words. Keep the phrases that already work, even informal ones.
2. Fix grammar, spelling and typos without comment. Don't make the tone more formal while doing it.
3. Cut repetition before adding anything.
4. If the reason behind something is missing, ask for it. The reason is usually the interesting part.
5. Stop when it's clear. More polish makes it sound less like a person.

Never invent facts, feelings, numbers or anecdotes to make text sound human, and don't add mistakes on purpose. If a sentence needs a detail you don't have, leave `[Daim: which year?]` in the draft.

## Avoid

- **Résumé language:** passionate, driven, results-oriented, proven track record, obsessive attention to detail.
- **Marketing language:** leverage, seamless, robust, empower, elevate, cutting-edge, craft, journey.
- **Set-up contrasts:** "It's not just a website, it's a..." Say what it is.
- **Automatic threes:** use as many items as there are.
- **Closing lines that only sum up or inspire.** End on the last useful thing.
- **Em dashes.** Use a comma, a period or parentheses.
- **Emoji** in site copy, READMEs and commits.
- **More than one exclamation mark** on a page.

## Examples

The rewrites are drafts, not approved copy.

**A claim anyone could make**

> Before: I care most about interfaces that work for everyone, in any language.
>
> After: Accessibility and localization are the parts of front-end I keep coming back to. My thesis was an online classroom in English and Italian, with dates and numbers localized for each.

**Résumé language**

> Before: Equipped with my obsessive attention to detail and my unequivocal love for making things, I want to bring my mission-driven goal to every website.
>
> After: I love making things, and I'm picky about the details.

**A project description**

> Before: InteReact is a comprehensive platform that seamlessly empowers language learners.
>
> After: InteReact puts the online classroom, chat, live stream and calendar in one app, so language learners don't have to switch between apps.

## By type

**Site copy:** a visitor should know who Daim is and what Daim does within the first two sentences. Use American spelling, as in "color" and "localized".

**READMEs:** what it is, how to run it, where things are. Skip badges and feature lists.

**Commits:** say what changed, starting with a verb, in under 72 characters. One change per commit.

- Good: `Fix layout bug for mobile screens in project box`
- Too vague: `Additional changes`
- Prefixes such as `fix:` are optional.

**Pull requests:** a few bullets on what changed, plus the reason if it isn't obvious. "To remove warning since Tailwind v3 does not use Purge CSS anymore" is enough.

**Code comments:** explain why, not what. See [code.md](code.md).

**Interface text:** name the action, as in "Pause" and "Resume". Link text should make sense when read on its own.

**Translations:** the Japanese and Arabic labels haven't been checked by a native speaker. Mark any new translation as unchecked when you hand it over.
