import RandomTeams from '../gen9/teams';

export class RandomRandomRouletteTeams extends RandomTeams {
	// Player seeds of the placeholder teams, so Random Roulette's start() can reuse them
	teamSeeds = new WeakMap<PokemonSet[], PRNGSeed>();

	override getTeam(options: PlayerOptions | null = null) {
		const team = super.getTeam(options);
		if (options?.seed) this.teamSeeds.set(team, options.seed);
		return team;
	}
}

export default RandomRandomRouletteTeams;
