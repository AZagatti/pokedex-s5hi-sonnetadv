import { z } from "zod";

const namedResourceSchema = z.object({
  name: z.string(),
  url: z.string(),
});

export type NamedResource = z.infer<typeof namedResourceSchema>;

export const namedApiResourceListSchema = z.object({
  count: z.number(),
  next: z.string().nullable(),
  previous: z.string().nullable(),
  results: z.array(namedResourceSchema),
});

export type NamedApiResourceList = z.infer<typeof namedApiResourceListSchema>;

const pokemonSpritesSchema = z.object({
  back_default: z.string().nullable(),
  back_shiny: z.string().nullable(),
  front_default: z.string().nullable(),
  front_shiny: z.string().nullable(),
  other: z
    .object({
      home: z
        .object({
          front_default: z.string().nullable(),
          front_shiny: z.string().nullable().optional(),
        })
        .optional(),
      "official-artwork": z
        .object({
          front_default: z.string().nullable(),
          front_shiny: z.string().nullable().optional(),
        })
        .optional(),
    })
    .optional(),
});

const pokemonCriesSchema = z
  .object({
    latest: z.string().nullable().optional(),
    legacy: z.string().nullable().optional(),
  })
  .optional();

export const pokemonSchema = z.object({
  abilities: z.array(
    z.object({
      ability: namedResourceSchema,
      is_hidden: z.boolean(),
      slot: z.number(),
    })
  ),
  base_experience: z.number().nullable(),
  cries: pokemonCriesSchema,
  height: z.number(),
  id: z.number(),
  moves: z.array(
    z.object({
      move: namedResourceSchema,
    })
  ),
  name: z.string(),
  order: z.number(),
  species: namedResourceSchema,
  sprites: pokemonSpritesSchema,
  stats: z.array(
    z.object({
      base_stat: z.number(),
      effort: z.number(),
      stat: namedResourceSchema,
    })
  ),
  types: z.array(
    z.object({
      slot: z.number(),
      type: namedResourceSchema,
    })
  ),
  weight: z.number(),
});

export type Pokemon = z.infer<typeof pokemonSchema>;

const flavorTextEntrySchema = z.object({
  flavor_text: z.string(),
  language: namedResourceSchema,
});

export const pokemonSpeciesSchema = z.object({
  evolution_chain: z.object({ url: z.string() }).nullable(),
  flavor_text_entries: z.array(flavorTextEntrySchema),
  genera: z.array(
    z.object({
      genus: z.string(),
      language: namedResourceSchema,
    })
  ),
  id: z.number(),
  name: z.string(),
});

export type PokemonSpecies = z.infer<typeof pokemonSpeciesSchema>;

const chainLinkBaseSchema = z.object({
  evolution_details: z.array(
    z.object({
      item: namedResourceSchema.nullable().optional(),
      min_level: z.number().nullable(),
      trigger: namedResourceSchema.nullable().optional(),
    })
  ),
  species: namedResourceSchema,
});

export type ChainLink = z.infer<typeof chainLinkBaseSchema> & {
  evolves_to: ChainLink[];
};

const chainLinkSchema: z.ZodType<ChainLink> = chainLinkBaseSchema.extend({
  evolves_to: z.lazy(() => z.array(chainLinkSchema)),
});

export const evolutionChainSchema = z.object({
  chain: chainLinkSchema,
  id: z.number(),
});

export type EvolutionChain = z.infer<typeof evolutionChainSchema>;

export const generationSchema = z.object({
  id: z.number(),
  name: z.string(),
  pokemon_species: z.array(namedResourceSchema),
});

export type Generation = z.infer<typeof generationSchema>;

export const typeDetailSchema = z.object({
  id: z.number(),
  name: z.string(),
  pokemon: z.array(
    z.object({
      pokemon: namedResourceSchema,
      slot: z.number(),
    })
  ),
});

export type TypeDetail = z.infer<typeof typeDetailSchema>;

export const berrySchema = z.object({
  firmness: namedResourceSchema,
  flavors: z.array(
    z.object({
      flavor: namedResourceSchema,
      potency: z.number(),
    })
  ),
  growth_time: z.number(),
  id: z.number(),
  item: namedResourceSchema,
  max_harvest: z.number(),
  name: z.string(),
  natural_gift_power: z.number(),
  natural_gift_type: namedResourceSchema,
  size: z.number(),
  smoothness: z.number(),
  soil_dryness: z.number(),
});

export type Berry = z.infer<typeof berrySchema>;

export const itemSchema = z.object({
  id: z.number(),
  name: z.string(),
  sprites: z.object({
    default: z.string().nullable(),
  }),
});

export type Item = z.infer<typeof itemSchema>;
