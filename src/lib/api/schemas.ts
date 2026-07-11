import { z } from "zod";

export const namedApiResourceSchema = z.object({
  name: z.string(),
  url: z.string(),
});

export const namedApiResourceListSchema = z.object({
  count: z.number(),
  next: z.string().nullable(),
  previous: z.string().nullable(),
  results: z.array(namedApiResourceSchema),
});

const spritesSchema = z.object({
  back_default: z.string().nullable(),
  back_shiny: z.string().nullable(),
  front_default: z.string().nullable(),
  front_shiny: z.string().nullable(),
  other: z.object({
    "official-artwork": z.object({
      front_default: z.string().nullable(),
    }),
  }),
});

export const pokemonSchema = z.object({
  abilities: z.array(
    z.object({
      ability: namedApiResourceSchema,
      is_hidden: z.boolean(),
      slot: z.number(),
    })
  ),
  cries: z.object({
    latest: z.string().nullable(),
    legacy: z.string().nullable(),
  }),
  height: z.number(),
  id: z.number(),
  moves: z.array(z.object({ move: namedApiResourceSchema })),
  name: z.string(),
  species: namedApiResourceSchema,
  sprites: spritesSchema,
  stats: z.array(
    z.object({
      base_stat: z.number(),
      stat: namedApiResourceSchema,
    })
  ),
  types: z.array(
    z.object({
      slot: z.number(),
      type: namedApiResourceSchema,
    })
  ),
  weight: z.number(),
});

export type Pokemon = z.infer<typeof pokemonSchema>;

export const pokemonSpeciesSchema = z.object({
  color: namedApiResourceSchema,
  evolution_chain: z.object({ url: z.string() }),
  flavor_text_entries: z.array(
    z.object({
      flavor_text: z.string(),
      language: namedApiResourceSchema,
    })
  ),
  genera: z.array(
    z.object({
      genus: z.string(),
      language: namedApiResourceSchema,
    })
  ),
  generation: namedApiResourceSchema,
  id: z.number(),
  is_legendary: z.boolean(),
  is_mythical: z.boolean(),
  name: z.string(),
});

export type PokemonSpecies = z.infer<typeof pokemonSpeciesSchema>;

const evolutionDetailSchema = z.object({
  item: namedApiResourceSchema.nullable(),
  min_happiness: z.number().nullable(),
  min_level: z.number().nullable(),
  trigger: namedApiResourceSchema.nullable(),
});

export interface EvolutionChainLink {
  evolution_details: z.infer<typeof evolutionDetailSchema>[];
  evolves_to: EvolutionChainLink[];
  species: z.infer<typeof namedApiResourceSchema>;
}

const evolutionChainLinkSchema: z.ZodType<EvolutionChainLink> = z.lazy(() =>
  z.object({
    evolution_details: z.array(evolutionDetailSchema),
    evolves_to: z.array(evolutionChainLinkSchema),
    species: namedApiResourceSchema,
  })
);

export const evolutionChainSchema = z.object({
  chain: evolutionChainLinkSchema,
});

export const generationSchema = z.object({
  id: z.number(),
  name: z.string(),
  pokemon_species: z.array(namedApiResourceSchema),
});

export type Generation = z.infer<typeof generationSchema>;

export const typeDetailSchema = z.object({
  id: z.number(),
  name: z.string(),
  pokemon: z.array(
    z.object({
      pokemon: namedApiResourceSchema,
      slot: z.number(),
    })
  ),
});

export type TypeDetail = z.infer<typeof typeDetailSchema>;

export const berrySchema = z.object({
  firmness: namedApiResourceSchema,
  flavors: z.array(
    z.object({
      flavor: namedApiResourceSchema,
      potency: z.number(),
    })
  ),
  growth_time: z.number(),
  id: z.number(),
  item: namedApiResourceSchema,
  max_harvest: z.number(),
  name: z.string(),
  natural_gift_power: z.number(),
  natural_gift_type: namedApiResourceSchema,
  size: z.number(),
  smoothness: z.number(),
  soil_dryness: z.number(),
});

export type Berry = z.infer<typeof berrySchema>;
