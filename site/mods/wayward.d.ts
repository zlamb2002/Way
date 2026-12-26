// Wayward 2026-12-21: every type a mod can use. Keep this file in the mods folder
// and your editor checks your mod against it. See README.md.
export type NoticeTone = "info" | "good" | "warn";
/** The picture jobs that have a button of their own (or the picture itself). */
export type PictureButton = "scene" | "redraw" | "more";
export interface ModPage {
	/** Unique within the mod. */
	id: string;
	/** The page's title, after your mod's name. */
	title: string;
	/** Fill `el` when the page opens. May return a function the game calls when it closes. */
	render(el: HTMLElement): void | (() => void);
	/** Called after each change to the game while the page is open. */
	update?(el: HTMLElement): void;
}
export type WifeOutfit = "modest" | "peasant_smock" | "serving_dress" | "patched_sundress" | "linen_shift" | "barmaid_corset" | "wench_bodice" | "his_shirt" | "crop_blouse_skirt" | "breast_band_skirt" | "strapless_thigh_boots" | "bath_linen_wrap" | "bath_shift" | "bath_gown" | "bath_bindings" | "bath_towel" | "bath_sheer_chemise" | "nightshift" | "silk_robe" | "lingerie" | "pink_babydoll" | "auburn_babydoll" | "satin_babydoll" | "sheer_chemise" | "sheer_nightgown" | "slave_collar" | "naked" | (string & {});
export type ExposureFlag = "bodiceUnlaced" | "topPulledDown" | "topRemoved" | "skirtUp" | "skirtRemoved" | "pantiesAside" | "pantiesRemoved";
export interface WifeExposure {
	bodiceUnlaced?: boolean;
	topPulledDown?: boolean;
	topRemoved?: boolean;
	skirtUp?: boolean;
	skirtRemoved?: boolean;
	pantiesAside?: boolean;
	pantiesRemoved?: boolean;
	source?: "patron" | "dare" | "scene" | "self";
	sanctioned?: Partial<Record<ExposureFlag, true>>;
	privately?: Partial<Record<ExposureFlag, true>>;
	setAtSlot?: number;
	heldUntilSlot?: number;
}
export type GarmentEdge = "neckOpen" | "neckDown" | "hemUp" | "aside" | "off";
export interface EdgeMarks {
	sanctioned?: true;
	privately?: true;
	wholly?: true;
}
export interface Clothes {
	edges: Record<string, Partial<Record<GarmentEdge, EdgeMarks>>>;
	goingWithout?: true;
	source?: WifeExposure["source"];
	setAtSlot?: number;
	heldUntilSlot?: number;
}
export type LookFocus = "tits" | "ass" | "pussy";
export type LookFocusReaction = "pleased" | "coy" | "unaware" | "uncomfortable" | "annoyed" | "flash_eager" | "flash_hesitant";
export type Region = "cleavage" | "breasts" | "belly" | "thighs" | "crotch" | "buttocks";
export type Edge = GarmentEdge;
export type Neck = "laces" | "buttons" | "drawstring" | "straps" | "wrap" | "knot" | "ribbon" | "neckline";
export type GarmentLayer = "under" | "main" | "over" | "legs" | "accessory";
export interface Garment {
	id: string;
	noun: string;
	neck?: Neck;
	layer: GarmentLayer;
	covers: Region[];
	sheer?: Region[];
	edges: Partial<Record<Edge, {
		uncovers: Region[];
		needs?: Edge;
	}>>;
	hidesUnder?: boolean;
	underwear?: boolean;
	tags: string;
	edgeTags?: Partial<Record<Edge, string>>;
}
export type SexActCategory = "touch" | "teasing" | "manual" | "oral" | "breast" | "penetrative" | "anal";
export type ActAffinityTag = "romantic" | "oral" | "vaginal" | "anal" | "breast" | "submission" | "domination";
export type FinishType = "cum_inside" | "cum_on_face" | "cum_on_body" | "cum_on_hands" | "cum_in_mouth" | "cum_on_breasts" | "pull_out" | "elena_orgasm" | "mutual_orgasm"
 | "not_on_her";
export type NudityLevel = "none" | "partial" | "full";
export type ActFocus = "him" | "her" | "mutual";
export type AftermathTag = "cum_on_face" | "cum_on_chest" | "cum_on_body" | "cum_on_hands" | "cum_dripping_thighs" | "sweat_glistening" | "disheveled_hair" | "flushed_skin" | "bite_marks" | "messy_clothes";
export type ActPosture = "lying" | "sitting" | "standing" | "kneeling" | "bent_over" | "any";
export interface SexAct {
	id: string;
	posture: ActPosture;
	gate: AcceptanceCategory;
	finalityTier?: 0 | 1 | 2 | 3;
	rung?: PatronInteractionStage;
	works?: Partial<Record<"vaginal" | "oral" | "anal" | "breasts", number>>;
	needs?: {
		actor?: BodyPart$1[];
		elena?: BodyPart$1[];
	};
	module?: string;
	pace?: Record<"keep_going" | "go_faster" | "go_slower", {
		label: string;
		description: string;
	}>;
	mouthOnHer?: true;
	narration?: {
		start: string;
		ongoing: string;
	};
	name: string;
	description: string;
	category: SexActCategory;
	intensity: number;
	minWillingness: number;
	eagerWillingness: number;
	requiresPrivacy: boolean;
	requiresNudity: NudityLevel;
	pleasureRate: {
		actor: number;
		elena: number;
	};
	stimulation: number;
	duration: {
		min: number;
		max: number;
	};
	canFinishWith: FinishType[];
	focus: ActFocus;
	canEscalateTo: string[];
	canDeescalateTo: string[];
	escalatesFrom?: string[];
	imageTagVariants: {
		pov: string[];
		voyeur: string[];
	};
	bares: Region[];
	aftermathTags: AftermathTag[];
	playerAvailable: boolean;
	patronAvailable: boolean;
	elenaReceiving: boolean;
}
export type CoreCategory = "visual_modest" | "visual_thigh" | "visual_undergarments" | "visual_payment" | "visual_explicit" | "visual_topless" | "visual_bottomless" | "visual_full_nude" | "touch_affection" | "kiss_chaste" | "kiss_real" | "touch_over_clothes" | "touch_breasts" | "touch_under_skirt" | "manual_giving" | "manual_receiving" | "fingers_inside" | "oral_giving" | "oral_receiving" | "genital_rubbing" | "watch_him" | "sex_vaginal" | "sex_rough" | "sex_anal" | "cum_on_skin" | "cum_on_face" | "cum_in_mouth" | "cum_swallow" | "sex_public" | "verbal_proposition" | "social_assertion" | "interrupt_patron" | "step_away_private";
export interface CategoryDef {
	difficulty: number;
	willingnessType: "touch" | "sex";
	hardBoundary: boolean;
	fromAStranger?: number;
}
export type NightSoFar = "none" | "physical" | "sex";
export type ModGateId = `${string}.${string}`;
export type AcceptanceCategory = CoreCategory | ModGateId;
export type PersonRef = {
	kind: "player";
} | {
	kind: "character";
	id: CharacterId;
} | {
	kind: "patron";
	name: string;
} | {
	kind: "person";
	id: string;
};
export type RelationshipTypeId = "parent" | "child" | "sibling" | "half_sibling" | "grandparent" | "grandchild" | "aunt_uncle" | "niece_nephew" | "cousin" | "step_parent" | "step_child" | "step_sibling" | "in_law" | "adopted_kin" | "godkin" | "milk_sibling" | "spouse" | "betrothed" | "lover" | "ex_lover" | "courting" | "widowed_of" | "childhood_friend" | "family_friend" | "neighbor" | "rival" | "enemy" | "stranger" | "acquaintance" | "regular" | "friend" | "employee" | "employer" | "coworker" | "tenant" | "landlord" | "creditor" | "debtor" | "servant" | "master" | "apprentice" | "mentor" | "ward" | "clergy" | "noble";
export interface RelationshipAssignment {
	readonly pairKey: string;
	readonly refs: readonly [
		PersonRef,
		PersonRef
	];
	kinship?: RelationshipTypeId;
	romantic?: RelationshipTypeId;
	tags: RelationshipTypeId[];
}
export type AcceptanceContext = AcceptanceAsk & {
	withWhom?: PersonRef;
	imagined?: true;
};
export type AcceptanceAsk = {
	kind: "player_intimate";
	characterId?: CharacterId;
	pressureLevel?: number;
	allowHardPress?: boolean;
	initiated?: boolean;
} | {
	kind: "player_service";
	characterId?: CharacterId;
	mood?: "flirty" | "pressured";
	otherWitnesses?: number;
	heJustSaidNo?: boolean;
	bedroomWearSeenBy?: number;
} | {
	kind: "patron_request";
	characterId?: CharacterId;
	seenAs?: AcceptanceCategory;
	comfortWithPatron: number;
	isReturning: boolean;
	activeCustomerId?: string;
	husbandPresent?: boolean;
	otherWitnesses?: number;
	pressureLevel?: number;
	midAct?: boolean;
	crowdJoinerWatchSlots?: number;
	rung?: PatronInteractionStage;
	lastsMinutes?: number;
	inHisBed?: NightSoFar;
	skipDistance?: number;
	selfInitiated?: number;
	husbandEncouraged?: boolean;
	heJustSaidNo?: boolean;
	requestedBy?: {
		name: string;
	};
	room?: LocationId;
	stillShowing?: boolean;
} | {
	kind: "paid_offer";
	characterId?: CharacterId;
	gold: number;
	comfortWithPatron: number;
	husbandEncouraged?: boolean;
	activeCustomerId?: string;
	husbandPresent?: boolean;
	otherWitnesses?: number;
	pressureLevel?: number;
	room?: LocationId;
} | {
	kind: "dare";
	characterId?: CharacterId;
	forHimAlone?: true;
	otherWitnesses?: number;
	extraDifficulty?: number;
	bedroomWearSeenBy?: number;
	tone?: AskTone;
	pressureLevel?: number;
	targetPatron?: {
		activeCustomerId: string;
		comfortWithPatron: number;
		isReturning: boolean;
		midAct?: boolean;
		skipDistance?: number;
	};
} | {
	kind: "player_interrupt";
	characterId?: CharacterId;
};
export type AcceptanceOutcome = "eager" | "hesitant" | "refuse" | "offended";
export interface ScoreContribution {
	label: string;
	group: "base" | "intox" | "mood" | "arousal" | "annoyance" | "familiarity" | "trust" | "comfort" | "commerce" | "self_initiated" | "latent" | "pressure" | "affinity" | "foresight" | "wall" | "multiplier";
	value: number;
	reason?: string;
}
/** What `use('wayward.her-reasons')` gives a mod. */
export interface HerReasonsApi {
	/** One of the game's own reasons (`ids()`), to run in your own:
	 *  `apply(score, ask)` on the ask your reason is given. With "Reasons"
	 *  turned off, a mod can put back the ones it wants. Undefined for an id
	 *  the game has not. */
	reason(id: string): Reason | undefined;
	/** The ids of the game's own reasons, in the order the game weighs them. */
	ids(): string[];
}
export type ShowCeiling = 0 | 1 | 2 | 3;
export type TouchCeiling = 0 | 1 | 2 | 3 | 4;
export type HousePrice = "low" | "fair" | "high";
export interface HousePlan {
	show: ShowCeiling;
	touch: TouchCeiling;
	price: HousePrice;
}
export type HouseLine = "show" | "touch";
type Attr$1 = "strength" | "deftness" | "vigor" | "wit" | "composure" | "charm";
export type PropertyId = "restore_energy" | "drain_energy" | "clear_fatigue" | "weary" | "sober" | "befuddle" | "mend" | "ease" | "drowse" | "kindle" | "quell" | `fortify_${Attr$1}` | `sap_${Attr$1}` | "restore_mana" | "open" | "embolden" | "cow" | "candor" | "nausea";
export type StorageUpgradeId = "kitchen_shelves" | "drying_rack" | "larder" | "pack_basket" | "pack_frame" | "cellar_racks" | "deeper_cellar" | "pantry_shelves";
export interface CharacterStats {
	readonly energy: number;
	readonly mood: number;
	readonly arousal: number;
}
export interface Affinities {
	romantic: number;
	oral: number;
	vaginal: number;
	anal: number;
	breast: number;
	exhibition: number;
	group: number;
	dominance: number;
	prostitution: number;
	drinking: number;
	taboo: number;
	money: number;
}
export type AffinityCategory = keyof Affinities;
export type AffinityTag = Exclude<AffinityCategory, "dominance"> | "submission" | "domination";
export type AffinityDeltas = Partial<Record<AffinityTag, number>>;
export interface IntoxicationState {
	level: number;
	lastDrinkSlot?: number;
	drinksToday: number;
	peakToday: number;
	tolerance?: number;
}
export type PersonalityTraits = Pick<CharacterAttributes, "openness" | "confidence">;
export interface CharacterAttributes {
	readonly strength: number;
	readonly deftness: number;
	readonly vigor: number;
	readonly wit: number;
	readonly composure: number;
	readonly charm: number;
	readonly honesty: number;
	readonly libido: number;
	readonly loyalty: number;
	readonly caution: number;
	readonly heart: number;
	readonly sexLove: number;
	readonly openness: number;
	readonly confidence: number;
}
export interface AttributeEffect {
	readonly attribute: keyof CharacterAttributes;
	readonly delta: number;
	readonly expiresAtSlot: number;
	readonly rampSlots?: number;
	readonly onsetSlots?: number;
	readonly appliedAtSlot?: number;
	readonly currentDelta?: number;
	readonly reach?: number;
	readonly source: string;
	readonly id: string;
}
export type ModifyAttributeDirection = "strengthen" | "weaken";
export type ModifyEffortLevel = "light" | "moderate" | "strong";
export type ModifyFocusLevel = "lasting" | "balanced" | "potent";
export type ModifyAffinityDirection = "raise" | "lower";
export interface AffinityEffect {
	readonly category: AffinityCategory;
	readonly delta: number;
	readonly expiresAtSlot: number;
	readonly source: string;
	readonly id: string;
}
export type BodyPart = "head" | "torso" | "arm_l" | "arm_r" | "leg_l" | "leg_r";
export type WoundKind = "cut" | "bruise" | "sprain" | "gore" | "bite";
export interface Wound {
	hurt: number;
	kind?: WoundKind;
	salvedAtSlot?: number;
	salveStrength?: number;
	usedOnDay?: number;
}
export type PlayerBody = Record<BodyPart, Wound>;
export type SkillId = "hunting" | "foraging" | "brewing" | "cooking" | "serving";
export type PlayerSkills = Record<SkillId, number>;
export type TradeGood = {
	kind: "ingredient";
	id: string;
} | {
	kind: "cup";
	id: string;
};
export type Asking = "cheap" | "fair" | "dear";
export interface Deal {
	buys: Array<{
		key: string;
		n: number;
	}>;
	sells: Array<{
		good: TradeGood;
		n: number;
	}>;
	haggle: number;
}
export type TradeRow = "herbs" | "potions" | "hunt" | "leather";
export type RowMode = "off" | "listed" | "all";
export interface RowTerms {
	mode: RowMode;
	asking: Asking;
}
export interface ForSale {
	cups: string[];
	ingredients: Partial<Record<string, number>>;
	asking?: Asking;
	rows?: Partial<Record<TradeRow, RowTerms>>;
	keep?: {
		cups: string[];
		ingredients: string[];
	};
	offers?: OfferTerms;
}
export interface OfferTerms {
	on: boolean;
	herBelow: number;
}
export interface TradeOffer {
	customerId: string;
	good: TradeGood;
	name: string;
	n: number;
	gold: number;
	why: string;
	to: "him" | "her";
}
export interface Brew {
	id: string;
	effects: Array<{
		property: PropertyId;
		units: number;
	}>;
	from: string[];
	day: number;
}
export interface Dose {
	targetId: string;
	property: PropertyId;
	remaining: number;
	perMinute: number;
}
export type BenchWork = {
	kind: "brew";
	ingredients: string[];
	batch: number;
	minutes: number;
	minutesLeft: number;
} | {
	kind: "experiment";
	pick: string[];
	minutes: number;
	minutesLeft: number;
}
 | {
	kind: "scrape";
	hides: number;
	minutes: number;
	minutesLeft: number;
}
 | {
	kind: "leather";
	hides: number;
	minutes: number;
	minutesLeft: number;
};
export interface PitBatch {
	n: number;
	readyDay: number;
}
export interface StillroomState {
	ingredients: Partial<Record<string, number>>;
	cups: Brew[];
	known: Partial<Record<string, PropertyId[]>>;
	brewsToday: number;
	bench?: BenchWork;
	pit?: PitBatch[];
	offers?: TradeOffer[];
	atBench?: boolean;
	storage?: StorageUpgradeId[];
	soldRecently?: Partial<Record<string, number>>;
	dosesToday: Partial<Record<string, number>>;
	doses?: Dose[];
	forSale?: ForSale;
	offerRefusedNight?: number;
	lore?: number;
	potions?: Partial<Record<string, number[] | number>>;
	recipesKnown?: string[];
}
export interface ShoppingSession {
	tryingOnOutfitId?: string;
	shyOutfitId?: string;
	askedOutfitId?: string;
	previousOutfit: WifeOutfit;
	purchasedThisSession: boolean;
	enteredAtSlot: number;
	lastReaction?: string;
}
export type ErrandType = "market" | "side_job" | "merchant" | "nap" | "sleep_in" | "night" | "grim_labor" | "collector_crew" | "collector_favor" | "family_visit" | "outreach_bill" | "outreach_hail" | "outreach_crier" | "market_stall" | OutingKind;
export type OutingKind = "forage" | "hunt";
export type OutingAim = "common" | "rare" | "small" | "big";
export interface OutingLoad {
	ingredients: Partial<Record<string, number>>;
	food: number;
}
export interface OutingRun {
	aim: OutingAim;
	load: OutingLoad;
	kinds: string[];
	taken: string[];
	missed: string[];
	leftBehind: number;
	saidFull?: boolean;
	hurts?: Array<{
		part: BodyPart;
		kind: WoundKind;
		amount: number;
	}>;
}
export type CollectorOfferKind = "grace" | "errand" | "crew" | "company";
export type CollectorDemandId = CollectorOfferKind | `${string}.${string}`;
export interface ErrandSession {
	reason: ErrandType;
	startSlot: number;
	returnAtSlot: number;
	goldEarned?: number;
	servedFraction?: number;
	outing?: OutingRun;
	goldSpent?: number;
	suppliesGained?: Partial<Supplies>;
	napDurationMinutes?: number;
	napEnergyRestore?: number;
	collectorWaitingSince?: number;
	collectorLookedSlot?: number;
	collectorVisitedThisShift?: boolean;
	collectorMissedHerThisShift?: boolean;
	collectorCorruptedThisShift?: boolean;
	collectorLieToldThisShift?: boolean;
	collectorLieCaughtThisShift?: boolean;
	familyVisitPersonId?: string;
	nightUnderway?: true;
	interrupted?: {
		text: string;
		slot: number;
	};
}
export interface AwayEventRecord {
	slot: number;
	type: "patron_interaction" | "ambient" | "customer_served" | "customer_lost";
	text: string;
	patronId?: string;
	maxStage?: PatronInteractionStage;
	eventCategory?: string;
	proposition?: string;
	seq?: number;
	imageKey?: string;
	inLog?: true;
}
export type Emotion = "fear" | "sadness" | "shame" | "guilt" | "regret" | "disgust" | "anger" | "contempt" | "numbness" | "tenderness" | "pride" | "elation" | "ecstasy" | "contentment" | "longing" | "desire" | "humiliation" | "devotion" | "arousal_buzz" | "considering" | "confused_about_him" | "unspoken_pressure" | "pushed_away";
export type AcceptanceCategoryHint = string;
export type ConfessionReception = "comfort" | "wounded" | "angry" | "tell_me" | "sanctioned" | "repaired";
export interface ConfessionEntry {
	day: number;
	slot: number;
	severity: number;
	stage?: SexualStage;
	category?: AcceptanceCategoryHint;
	patron?: string;
	reception?: ConfessionReception;
}
export type FeelingTargetKind = "husband" | "patron" | "self" | "work" | "other";
export interface FeelingTarget {
	kind: FeelingTargetKind;
	id?: string;
}
export type FeelingClass = "transient" | "persistent";
export interface FeelingPulse {
	emotion: Emotion;
	intensity: number;
	source: string;
	triggeredAtSlot: number;
	expiresAtSlot: number;
	target?: FeelingTarget;
	class?: FeelingClass;
}
export interface CharacterChange {
	key: string;
	label: string;
	delta?: number;
	note?: string;
	tier: "headline" | "dev";
	goodSign?: boolean;
	via?: string;
}
export interface ActionDelta {
	slot: number;
	changes: CharacterChange[];
}
export interface NotedMoment {
	emotion: Emotion;
	source: string;
	day: number;
	slot: number;
	blurb: string;
}
export interface LeftAlone {
	askedDay: number;
	answer: "promised" | "honest" | "waved_off";
	letGoNight?: number;
	saidNoNight?: number;
	outSince?: {
		slot: number;
		againstHerNo: boolean;
	};
	broken: number;
	atTheDoor?: {
		reason: ErrandType;
		purchase?: {
			cart: Supplies;
			cost: number;
		};
		header?: string;
		aim?: OutingAim;
		collectorUndo?: CollectorVisitUndo;
	};
}
export interface SceneAct<Act extends string = string, Place extends string = string> {
	act?: Act;
	place?: Place;
	minutesAtAct: number;
	pleasure?: Partial<Record<ActorId, number>>;
	herClimaxes?: number;
	paceLine?: {
		key: string;
		slot: number;
	};
}
export type IndecencyBand = "fine" | "improper" | "indecent" | "obscene";
export type SightTook = "none" | "woman" | "man" | "forced";
export interface WitnessMark {
	band: IndecencyBand;
	took?: SightTook;
	tipped?: true;
}
export type WitnessMarks = Record<string, WitnessMark>;
export interface Telling {
	teller: CharacterId;
	woman: CharacterId;
	saw: string;
	weight: number;
	refused?: true;
	day: number;
	told?: {
		reaction: "furious" | "cold" | "sharp_word";
		heHeard: boolean;
	};
}
export type SexSceneType = "kissing" | "bold_touch" | "groping" | "grinding" | "lap_dance" | "thigh_job" | "handjob" | "rubbing_her" | "fingering" | "mutual_touching" | "blowjob" | "deepthroat" | "cunnilingus" | "face_sitting" | "sixty_nine" | "breast_worship" | "titfuck" | "sex" | "riding" | "standing_sex" | "sex_rough" | "anal_fingering" | "anal";
export type TouchPlace = "hand" | "arm" | "shoulder" | "face" | "waist" | "thigh" | "belly" | "backside" | "breasts";
export interface ActiveSexScene {
	debtDeal?: { credit: number; neg: NonNullable<GameState["collectorNeg"]> };
	rolePartner?: boolean;
	partnerName?: string;
	playerFinished?: boolean;
	sharedMinutes?: number;
	switchDeclined?: boolean;
	note?: string;
	characterId: CharacterId;
	contact: SceneAct<SexSceneType, TouchPlace> & {
		act: SexSceneType;
	};
	startedAtSlot: number;
	pendingPositionRequest?: string;
	chosenBy?: "him" | "her";
	herLead?: true;
	elenaClimaxesThisAct?: number;
	pressed?: true;
	agreedFinish?: AgreedFinish;
	herOwnHandSince?: number;
	finish?: SexSceneFinish;
	seenBy?: WitnessMarks;
}
export type AgreedFinish = "cum_on_face" | "cum_in_mouth";
export interface SexSceneFinish {
	scene: WifeScene;
	reason: FinishType;
	facialBoundary?: "eager" | "hesitant" | "refuse" | "offended";
	elenaAlsoOrgasmed: boolean;
	startedAtSlot: number;
	commandsIssued: number;
}
export type WifeScene = "kissing" | "groped_ass" | "groped_tits" | "fingered" | "hand_on_pussy" | "handjob" | "blowjob" | "titfuck" | "sex" | "sex_rough" | "anal" | "facial" | "finish_on_stomach" | "finish_on_chest" | "finish_on_back" | "cum_in_mouth" | "clean_with_mouth" | "grinding" | "lap_dance" | "thigh_job" | "mutual_touching" | "deepthroat" | "cunnilingus" | "face_sitting" | "sixty_nine" | "breast_worship" | "riding" | "standing_sex" | "anal_fingering" | "patron_chatting" | "patron_flirting" | "patron_touching" | "patron_bold" | "patron_groping" | "patron_groping_lap" | "patron_intimate_lap" | "patron_touch_hand" | "patron_touch_arm" | "patron_touch_shoulder" | "patron_touch_face" | "patron_touch_waist" | "patron_touch_thigh" | "patron_touch_belly" | "patron_touch_backside" | "patron_touch_breasts" | "patron_grope_breasts" | "patron_grope_under_skirt" | "patron_touch_waist_lap" | "patron_touch_thigh_lap" | "patron_touch_breasts_lap" | "patron_grope_breasts_lap" | "patron_grope_under_skirt_lap" | "patron_intimate" | "patron_hand_on_pussy" | "patron_hand_on_pussy_lap" | "patron_handjob" | "patron_blowjob" | "patron_rubbing" | "patron_sex" | "patron_anal" | "patron_anal_climax" | "patron_anal_finish" | "patron_anal_finish_pullout" | "patron_facial" | "patron_grinding" | "patron_lap_dance" | "patron_thigh_job" | "patron_mutual_touching" | "patron_deepthroat" | "patron_cunnilingus" | "patron_self_stroke" | "patron_breast_worship" | "patron_titfuck" | "patron_riding" | "patron_standing_sex" | "self_pleasure" | "bath_solo" | "bath_attendant" | "bath_attendant_wash_chest" | "bath_attendant_wash_body" | "bath_attendant_handjob" | "bath_with_patron" | "patron_handjob_finish" | "patron_sex_finish" | "patron_sex_finish_pullout" | "patron_blowjob_swallow" | "patron_rubbing_finish" | "patron_handjob_climax" | "patron_blowjob_climax" | "patron_rubbing_climax" | "patron_sex_climax" | "patron_moment_cleavage" | "patron_moment_flash_tits" | "patron_moment_lift_skirt" | "patron_moment_sit_on_lap" | "patron_moment_show_tongue" | "patron_moment_twirl" | "patron_moment_pose_dance";
export type CustomerEventType = "flirt" | "rude" | "generous_tip" | "handsy_drunk" | "compliment" | "patron_approach" | "patron_offer" | "patron_brag" | "returning_patron_reference" | "drink_offer" | "repeat_offender" | "jealous_move";
export interface EventChoice {
	id: string;
	label: string;
	description: string;
	disabled?: boolean;
	disabledReason?: string;
	targetCustomerId?: string;
	stance?: "permitted" | "leaves" | "encouraged" | "between" | "warned";
	word?: "degrading" | "praising" | "tender" | "disapproving";
}
export type AlertSeverity = "info" | "warn" | "critical";
export interface AlertChoice {
	id: string;
	label: string;
	description?: string;
	stance?: EventChoice["stance"];
}
export interface Alert {
	characterId?: CharacterId;
	requiresPlayerWith?: CharacterId;
	requiresActWith?: string;
	id: string;
	kind: string;
	severity: AlertSeverity;
	pause?: boolean;
	title: string;
	body: string;
	facts?: AlertFact[];
	choices?: AlertChoice[];
	tags?: string[];
	slot: number;
}
export type FactTone = "time" | "gain" | "gold" | "loss" | "hurt" | "skill" | "quiet";
export interface AlertFact {
	label: string;
	value: string;
	rest?: string;
	tone: FactTone;
}
export interface AlertHistoryEntry {
	id: string;
	kind: string;
	severity: AlertSeverity;
	title: string;
	body: string;
	tags?: string[];
	slot: number;
	resolvedAtSlot?: number;
	resolvedChoiceId?: string;
}
export interface PendingEvent {
	tried?: boolean;
	roleOffer?: { kind: "interest" | "ribbon" | "introduce" | "date" | "private"; night: number; id?: string; name?: string };
	barOrder?: "clean" | "space";
	type: CustomerEventType | "wife_conversation" | "sex_scene" | "patron_interaction" | "elena_ask" | "situation_step" | "confrontation" | "outfit_reaction" | "back_room_interrupt" | "dishevelment" | "collector_visit" | "collector_briefing" | "patron_interrupt_refused" | "alert" | "leaving_confrontation" | "family_visit_moment" | "house_word_question" | "wife_walks_in" | "wife_hears" | "go_out" | "house_talk" | "who_goes";
	alert?: Alert;
	characterId?: CharacterId;
	customerId: string;
	customerName: string;
	text: string;
	choices: EventChoice[];
	actWeight?: number;
	category?: string;
	situationId?: string;
	situationStepId?: string;
	paidOfferTierId?: string;
	paidOfferGold?: number;
	sendUpBand?: "eager" | "reluctant";
	sendUpTargetId?: string;
	heldDare?: {
		dareId: string;
		targetId?: string;
	};
	lead?: "cuddle" | "handjob" | "rubbing" | "blowjob" | "sex";
	familyVisitEventId?: string;
	familyVisitPersonId?: string;
	familyVisitQueue?: Array<{
		eventId: string;
		personId: string;
	}>;
	question?: SceneQuestion;
}
export interface SceneQuestion {
	text: string;
	choices: EventChoice[];
}
export interface ActiveSituation {
	situationId: string;
	currentStepId: string;
	patronIds: string[];
	meta: Record<string, unknown>;
	startedAtSlot: number;
}
export interface ActiveSceneState {
	patron?: ActivePatronInteraction;
	sex?: ActiveSexScene;
	bathhouse?: ActiveBathhouseActivity;
	situation?: ActiveSituation;
	table?: ActiveTableGame;
}
export type TableStakeSource = "him" | "asked" | "taken" | "refused";
export interface ActiveTableGame {
	room: LocationId;
	characterId?: CharacterId;
	players: string[];
	askedFor?: string;
	stake?: {
		gold: number;
		source: TableStakeSource;
	};
	playerSeated: boolean;
	startedAtSlot: number;
	ante: number;
	hands: number;
	purseAtStart: number;
	tillAtSeat?: number;
	nextHandSlot: number;
	endAfterHand?: boolean;
	wager?: {
		customerId: string;
		tierId: string;
		gold: number;
	};
}
export interface LogEntry {
	slot: number;
	text: string;
	tone?: string;
	eventCategory?: string;
	coLocated?: boolean;
	important?: boolean;
	groupKey?: string;
	minor?: boolean;
	seq?: number;
	imageKey?: string;
}
declare const NEED_IDS: readonly [
	"hygiene",
	"company",
	"comfort",
	"bladder",
	"hunger"
];
export type NeedId = typeof NEED_IDS[number];
export interface Preferences {
	sex: "women" | "men" | "both";
	ageCenter: number;
	ageSpread: number;
	body?: Partial<Record<string, Record<string, number>>>;
}
export type PersonId = string;
export type HomeDistance = "same_town" | "day_ride" | "far";
export type PastWithHer = "good" | "strained" | "harmful";
declare const BELIEF_RUNGS: readonly [
	"nothing",
	"the_house",
	"about_her",
	"specific",
	"saw"
];
export type BeliefRung = typeof BELIEF_RUNGS[number];
export interface Belief {
	rung: BeliefRung;
	sinceDay: number;
	thinksHeKnows: boolean;
	aboutMoment?: string;
	sawWhat?: string;
	heardFrom?: PersonId;
	held?: Held;
}
export interface Held {
	about: CharacterId;
	heat: number;
	onHim: number;
	took: SightTook;
	band: IndecencyBand;
	gate?: string;
	man?: PersonRef;
	bared?: 1 | 2 | 3;
	nightwear?: true;
	day: number;
	said?: number;
	defied?: number;
	toldBy?: PersonId;
	toldHim?: number;
	hisAnswer?: HisWordAnswer;
	heardHim?: number;
	asked?: {
		ask: WordAsk;
		day: number;
	};
	herAnswer?: HerWordAnswer;
	broke?: {
		by: "hers" | "his";
		day: number;
	};
	stayAsked?: {
		day: number;
		yes: boolean;
	};
}
export type WordAsk = "stop_it" | "behind_a_door" | "off_the_floor" | "come_home" | "leave_him";
export type HerWordAnswer = "promise" | "defiant" | "breaks" | "confides";
export type HisWordAnswer = "she_chose" | "didnt_know" | "stop_it" | "not_as_it_looked" | "not_your_business" | "let_her_come" | "she_stays";
export interface Person {
	id: PersonId;
	name: string;
	sex: "f" | "m";
	generation: -2 | -1 | 0;
	age?: number;
	castAs?: string;
	lookPicked?: boolean;
	prefs?: Preferences;
	attributes: CharacterAttributes;
	lives: HomeDistance;
	circle: number;
	alive: boolean;
	warmth: number;
	strictness: number;
	past: PastWithHer;
	presence: number;
	belief: Belief;
	regard: number;
	lastVisitDay?: number;
	answers?: AnswersByAsker;
	mind?: MindMemory;
}
export type NodeKey = "player" | `char:${string}` | `person:${string}`;
export type PrimitiveLinkKind = "parent_of" | "partner_of" | "sibling_of" | "friend_of" | "employs";
export interface PersonLink {
	kind: PrimitiveLinkKind;
	from: NodeKey;
	to: NodeKey;
}
export interface HerCircle {
	of: CharacterId;
	home: HomeDistance;
	persons: Person[];
	links: PersonLink[];
}
export interface PersonVisit {
	of: CharacterId;
	personId: PersonId;
	arrivedSlot: number;
	leaveAtSlot: number;
	toSee: boolean;
	weighed?: number;
	walkedOutOn?: number;
}
export interface Reach {
	day: number;
	slot: number;
	id: string;
	answer: "met" | "later" | "brushed";
}
export interface ActionAffinity {
	exposures: number;
	valence: number;
	lastSlot: number;
}
export type TopOfMindItem = {
	kind: "echo";
	eventId: string;
	label: string;
	weight: number;
} | {
	kind: "latent";
	latentId: string;
	weight: number;
} | {
	kind: "anticipation";
	ref: string;
	label: string;
	weight: number;
} | {
	kind: "body";
	note: BodyNote;
	weight: number;
};
export type BodyNote = "sore" | "rested" | "restless" | "spent" | "cycle" | "wanting";
export interface DailyState {
	day: number;
	energy: number;
	mood: number;
	heat: number;
	bodyNote?: BodyNote;
	topOfMind: TopOfMindItem[];
	surfaceHint?: string;
	volatility: number;
}
export interface ElenaDrives {
	financial: number;
	approval: number;
	desire: number;
	security: number;
	social: number;
	pride: number;
	longing: number;
}
export type DriveType = keyof ElenaDrives;
export type InnerThoughtType = "conflicted" | "aroused" | "anxious" | "wistful" | "defiant" | "numb";
export interface LastPatronContext {
	patronName: string;
	maxStage: PatronInteractionStage;
	maxSlot?: PrimarySexSlot;
	gropePlace?: GropePlace;
	endReason: string;
	playerEncouraged: boolean;
	elenaComfort: number;
	elenaPleasure?: number;
	remarksUsedThisContext?: string[];
	guidanceAsked?: boolean;
	createdAtSlot?: number;
	acknowledged?: boolean;
	playerWitnessed?: boolean;
	afterglow?: PatronAfterglow;
}
export interface PendingPrompt {
	kind: "patron_guidance";
	slot: number;
	patronName?: string;
	promptText: string;
}
export interface AmendsState {
	trigger: "caught_in_act";
	openedSlot: number;
	openedDay: number;
	intensity: number;
	suppressUntilDay: number;
	warmthReceived: number;
	rebuffReceived: number;
	resolved?: "reconciled" | "rebuffed" | "faded";
}
export type WifeTask = "idle" | "greeting" | "taking_order" | "serving" | "cleaning" | "cooking" | "passed_out" | "bathing" | "resting" | "composing" | "sleeping" | "at_market" | "away";
export type HerOutingKind = "women" | "kin" | "clothier" | "healer";
export interface HerOuting {
	day: number;
	kind: HerOutingKind;
	leftSlot: number;
	untilSlot?: number;
	source: "herself" | "asked" | "bounded" | "refused";
	took: number;
	forHim?: boolean;
	heard?: {
		her?: string;
		teller?: string;
		him?: "debt" | "turned_out";
		himName?: string;
	};
	dress?: {
		id: string;
		price: number;
		bought: boolean;
	};
	gift?: number;
	wanted?: number;
	told?: boolean;
	toldWhere?: boolean;
	personId?: PersonId;
}
export interface MarketTrip {
	day: number;
	untilSlot?: number;
	took: number;
	cart: Record<"food" | "beer" | "wine", number>;
	dress?: string;
	outFor?: "cry" | "hail" | "stall";
}
export interface WifeDay {
	currentTask: WifeTask;
	taskTarget?: string;
	busyUntilSlot: number;
	talkingWith?: PersonRef;
	locationUntilSlot?: number;
	toldHimOutOfBathAtSlot?: number;
	retiredAtSlot?: number;
	needs?: Partial<Record<NeedId, number>>;
	stayedInHerBedNight?: number;
	bedTonight?: LocationId;
	justToSleepNight?: number;
	hisStayAskNight?: number;
	retireHeldUntilSlot?: number;
	wakeSlot?: number;
	sickUntilDay?: number;
	purse?: number;
	wagesOwed?: number;
	cardsStake?: {
		day: number;
		source: TableStakeSource;
		gold: number;
		short: number;
	};
	marketTrip?: MarketTrip;
	outing?: HerOuting;
	stay?: {
		personId: string;
		fromDay: number;
		untilDay: number;
	};
	outingsTaken?: Partial<Record<HerOutingKind, {
		count: number;
		lastDay: number;
		gifts?: number;
	}>>;
	savingTold?: string;
	boughtHerself?: string[];
	dailyState?: DailyState;
}
export interface WifeDress {
	bareWork?: { outfit: WifeOutfit; clothes?: Clothes };
	outfitFromHim?: true;
	outfit: WifeOutfit;
	outfitBeforeBath?: WifeOutfit;
	sceneOverride?: WifeScene;
	sceneVariant?: number;
	sceneSetAtSlot?: number;
	onPatronLap?: boolean;
	aftermathTags?: string[];
	aftermathFadeAt?: Record<string, number>;
	aftermathFromPatron?: boolean;
	bareSeenBy?: {
		day: number;
		by: string[];
	};
	outfitBeforeTryOn?: WifeOutfit;
	bedroomOutfits?: string[];
	unwornOutfits?: string[];
	remarksUsedOnExposure?: {
		exposureSlot: number;
		ids: string[];
	};
	outfitReactedTo?: WifeOutfit;
	lookFocus?: LookFocus;
	lookFocusReaction?: LookFocusReaction;
	clothes?: Clothes;
}
export interface WifeBody {
	stats: CharacterStats;
	skills?: Partial<PlayerSkills>;
	skillPractice?: Partial<Record<SkillId, number>>;
	skillBest?: Partial<Record<SkillId, number>>;
	attributes?: CharacterAttributes;
	attributeEffects?: AttributeEffect[];
	intoxication?: IntoxicationState;
	passedOutAtSlot?: number;
	passedOutAcknowledged?: boolean;
	lastActionDelta?: ActionDelta;
	recentStimuli?: Record<string, {
		lastSlot: number;
		count: number;
	}>;
	lastOrgasmSlot?: number;
	orgasmsToday?: number;
	lastSexStageSlot?: number;
	sexStagesToday?: number;
	sexLoadToday?: number;
	lastSexStageLoad?: number;
	soreness?: {
		vaginal?: number;
		oral?: number;
		anal?: number;
		breasts?: number;
	};
	conditioning?: {
		vaginal?: number;
		oral?: number;
		anal?: number;
		breasts?: number;
	};
	anticipations?: Array<{
		label: string;
		intensity: number;
		expiresAtSlot: number;
		ceiling?: number;
	}>;
}
declare const MOTIVES: readonly [
	"energy",
	"hygiene",
	"comfort",
	"company",
	"bladder",
	"hunger",
	"desire",
	"affection",
	"esteem",
	"money",
	"security",
	"duty",
	"ease",
	"share",
	"integrity"
];
export type MotiveId = (typeof MOTIVES)[number];
export interface MindDone {
	n: number;
	lastSlot: number;
}
export interface MindPromise {
	to: PersonRef;
	covers: {
		gate: string;
	} | {
		duty: string;
	} | {
		kind: string;
	};
	day: number;
	meant: boolean;
	broken?: number;
}
export interface MindFailed {
	n: number;
	lastSlot: number;
	why: string;
}
export interface MindDecided {
	slot: number;
	key: string;
	motive: string;
}
export interface Intention {
	motive: MotiveId;
	target?: string;
	since: number;
	lastSlot: number;
	failures: number;
	idle: number;
	plan?: string[];
}
export interface MindEased {
	share: number;
	slot: number;
}
export interface MindMemory {
	done: Record<string, MindDone>;
	failed: Record<string, MindFailed>;
	recent: MindDecided[];
	picks: number;
	seen?: {
		share: number;
		slot: number;
	};
	intention?: Intention;
	eased?: Partial<Record<MotiveId, MindEased>>;
	metDesire?: {
		left: number;
		slot: number;
	};
	promises?: MindPromise[];
}
export type AnswerOutcome = "yes" | "no" | "offended";
export interface CategoryAnswers {
	nights: number;
	yesNights: number;
	firstNight: number;
	lastNight: number;
	lastAnswer: AnswerOutcome;
	recent: AnswerOutcome[];
	lastNoSlot?: number;
	last?: {
		answer: AnswerOutcome;
		slot: number;
	};
	answers?: number;
	yeses?: number;
}
export interface AnswerMemory {
	byCategory: Partial<Record<AcceptanceCategoryHint, CategoryAnswers>>;
	byRung?: Partial<Record<string, CategoryAnswers>>;
	byAct?: Partial<Record<string, CategoryAnswers>>;
	lastNoSlot?: number;
	pressure?: {
		slot: number;
		byVerb: Partial<Record<string, number>>;
	};
	nosToHim?: NosToHim;
}
export interface NosToHim {
	night: number;
	byStep: Partial<Record<string, {
		weight: number;
		slot: number;
		everyStep?: boolean;
	}>>;
}
export type AnswersByAsker = Partial<Record<string, AnswerMemory>>;
export type ConsentLevel = "exclusive" | "exploring" | "open";
export type LatitudeSource = "verbal_chat" | "verbal_post_act" | "praise_after" | "encouraged_in_moment" | "allowed_in_moment" | "walked_past" | "restricted_verbal" | "restricted_post_act" | "pulled_back_in_moment" | "seeded_default" | "derived_drift";
export interface LatitudeRead {
	encouragement: number;
	restriction: number;
	encouragementClarity: number;
	restrictionClarity: number;
	encouragementLastDay: number;
	restrictionLastDay: number;
	sources: {
		encouragement?: LatitudeSource[];
		restriction?: LatitudeSource[];
	};
}
export interface PatronLatitude {
	encouragement: number;
	restriction: number;
	encouragementLastDay: number;
	restrictionLastDay: number;
	sources: LatitudeSource[];
}
export interface WifeLatitude {
	byCategory: Record<string, LatitudeRead>;
	byPatron: Record<string, PatronLatitude>;
	marital?: Record<string, LatitudeRead>;
}
export interface WifeRelationship {
	readonly roleReversal?: {
		stage: 0 | 1 | 2 | 3 | 4;
		partners: string[];
		answers: { night: number; kind: string; name?: string; answer: string }[];
		night?: number;
		closed?: boolean;
		wear?: boolean;
		lastReply?: { name: string; verb: string; slot: number; yes: boolean };
	};
	readonly initiativeNight?: number;
	readonly taproom?: {
		floorNights?: number;
		floorNight?: number;
		regulars: {name: string; night: number; count: number}[];
		heard: string[];
		remarks: number;
		objections: number;
		remarkNight?: number;
		gossipNight?: number;
		greetingNight?: number;
		objectionNight?: number;
	};
	readonly recentSizes?: readonly number[];
	readonly barOrders?: { last: "obey" | "ignore" | "object"; streak: number; patron: string; day: number };
	readonly trust: number;
	answers?: AnswersByAsker;
	readonly tabooWarming?: number;
	readonly patronInteractionsEncouraged: number;
}
export type BeliefSource = "saw" | "heard" | "told" | "assumed";
export type HisWord = "go_on" | "dont";
export interface BeliefFact<V extends string = string> {
	value: V;
	source: BeliefSource;
	confidence: number;
	day: number;
	about?: string;
}
export interface Beliefs {
	hisWord?: BeliefFact<HisWord>;
	suspects?: BeliefFact<"working_on_me">;
	knows?: BeliefFact<"magic">;
}
export interface WifeMind {
	beliefs?: Beliefs;
	derangement?: number;
	derangementPeak?: number;
	mindBreaks?: number;
	hollowed?: boolean;
	relationship: WifeRelationship;
	selfConcept: PersonalityTraits;
	standardAtStart?: number;
	traitsAtGeneration?: PersonalityTraits;
	growthRates: {
		openness: {
			increase: number;
			decrease: number;
		};
		confidence: {
			increase: number;
			decrease: number;
		};
	};
	latentTraits: string[];
	noticedLatentTraits: string[];
	lastAgencySlot?: number;
	recentAgencyActions?: string[];
	mind?: MindMemory;
	drives?: ElenaDrives;
	lastActionDrive?: DriveType;
	affinities: Affinities;
	affinityEffects?: AffinityEffect[];
	feelings: FeelingPulse[];
	volatility?: number;
	identityStrain?: number;
	lastIdentityCrisisDay?: number;
	latitude?: WifeLatitude;
	crossedLineHistory?: Record<string, number>;
	actionAffinity?: Record<string, ActionAffinity>;
	recentContemptDeltas?: Array<{
		slot: number;
		day: number;
		delta: number;
		source: string;
	}>;
}
type Garment$1 = "top" | "skirt" | "panties";
export type VisualRung = "visual_modest" | "visual_thigh" | "visual_undergarments" | "visual_topless" | "visual_bottomless" | "visual_full_nude";
export type PretextId = "inspect_concern" | "help_with_ache" | "just_a_taste" | "warm_her_hands" | "straighten_strap" | "loosen_the_belt" | "tend_a_wound" | "measure_for_dress" | "sit_on_my_knee" | "spilled_on_her" | "dance_lesson" | "under_her_skirt" | "dropped_ring";
export type PlayerTone = "warm" | "cold" | "lascivious" | "protective" | "permissive" | "cruel";
export interface PlayerToneEntry {
	slot: number;
	tone: PlayerTone;
}
export type AskTone = "ask" | "dominant" | "deceptive";
export type DareReason = "host" | "coin" | "curiosity";
export interface PlayerPersonality {
	dominance: number;
	charisma: number;
	cunning: number;
}
export interface HusbandNature {
	share: number;
	warmth: number;
	attention: number;
	intensity: number;
	diligence: number;
}
export interface SpellProgress {
	proficiency: number;
	casts: number;
}
export interface MagicSitting {
	kind: "study" | "practice";
	minutes: number;
	minutesLeft: number;
}
export type CastableSpellId = "assay_purse" | "modify_attribute" | "modify_affinity" | "kindle_quell" | "heartsight";
export type MisfireOutcome = "clean" | "partial" | "overload" | "sideways" | "backlash";
export interface MagicCastRecord {
	slot: number;
	spell: CastableSpellId;
	outcome: MisfireOutcome;
	line: string;
	seen: number;
	felt: boolean;
}
export interface MagicRustMemo {
	understanding: number;
	attunement: number;
	studiedAt: number;
	usedAt: number;
	bestUnderstanding: number;
	bestAttunement: number;
}
export interface PlayerMagic {
	grimoireFound: boolean;
	understanding: number;
	attunement: number;
	mana: {
		current: number;
	};
	spells: {
		assay_purse?: SpellProgress;
		strengthen?: SpellProgress;
		weaken?: SpellProgress;
		sway_affinity?: SpellProgress;
		kindle_quell?: SpellProgress;
		heartsight?: SpellProgress;
	};
	sessionsToday: number;
	rust?: MagicRustMemo;
	lastCast?: MagicCastRecord;
	feltInFrontAt?: number;
	sitting?: MagicSitting;
	activeAssay?: {
		expiresAtSlot: number;
		reads: Record<string, number>;
	};
}
export interface Player {
	privatePatronKnown?: boolean;
	borrowedApronNight?: number;
	penisSize?: 0 | 1 | 2 | 3 | 4;
	stats: CharacterStats;
	age?: number;
	prefs?: Preferences;
	fatigue: number;
	skills?: Partial<PlayerSkills>;
	skillPractice?: Partial<Record<SkillId, number>>;
	skillBest?: Partial<Record<SkillId, number>>;
	attributes?: CharacterAttributes;
	attributeEffects?: AttributeEffect[];
	climaxSlots?: number[];
	derangement?: number;
	derangementPeak?: number;
	playerToneHistory?: PlayerToneEntry[];
	personality?: PlayerPersonality;
	nature?: HusbandNature;
	demeanor?: AskTone;
	dareReason?: DareReason;
	magic?: PlayerMagic;
	body?: PlayerBody;
	needs?: Partial<Record<NeedId, number>>;
	asleepSinceSlot?: number;
	atTablesUntilSlot?: number;
	bedTonight?: LocationId;
	mind?: MindMemory;
}
export type GamePhase = "prep" | "service" | "last_call" | "closed" | "bedroom";
export interface Bond {
	pairKey: string;
	refs: [
		PersonRef,
		PersonRef
	];
	familiarity: number;
	liking: Partial<Record<string, number>>;
	romance?: Partial<Record<string, number>>;
	desire?: Partial<Record<string, number>>;
	lastMetDay: number;
	turnedDownSlot?: number;
	asked?: {
		slot: number;
		byVerb: Partial<Record<string, number>>;
	};
	answers?: AnswersByAsker;
	moment?: {
		reached: number;
		slot: number;
		furthest: number;
	};
}
export interface Company {
	asker: PersonRef;
	with: PersonRef;
	room: LocationId;
	minutes: number;
	minutesLeft: number;
	roundSlot?: number;
	asked?: boolean;
	likingAtStart: number;
}
export type ScenarioId = "spring_festival" | "plague_rumor" | "lenders_man" | "bumper_harvest" | "elena_sick" | "tavern_brawl" | "traveling_actors" | "cold_snap" | "long_term_renter" | "town_meeting" | "merchants_visit" | "soldiers_billet" | "noble_visit" | "smuggler_negotiation" | "quiet_pair";
export type ModifierKind = "customer_arrival_mult" | "tip_mult_persona" | "supply_cost_add";
export interface ActiveModifier {
	kind: ModifierKind;
	value: number;
	expiresDay: number;
	personaTag?: string;
	label: string;
}
export interface ScenarioState {
	lastFiredDay: Partial<Record<ScenarioId, number>>;
	activeModifiers: ActiveModifier[];
}
export interface NarrationRecord {
	id: string;
	slot: number;
}
export type NarrationMemory = NarrationRecord[];
export type Sky = "clear" | "overcast" | "rain" | "storm" | "fog" | "snow";
export interface WeatherDay {
	day: number;
	sky: Sky;
	turn?: {
		atSlot: number;
		sky: Sky;
		told?: boolean;
	};
}
export interface FreeWill {
	self?: boolean;
	work?: boolean;
	errands?: boolean;
}
export type FreeWillGroup = keyof FreeWill;
export interface WorldSetting {
	preset: string;
	dials: Record<string, number>;
}
export interface GameState {
	partyNight?: number;
	adultsNight?: { day: number; hosts: string[]; paid: string[] };
	nightFollowing?: number;
	slot: number;
	phase: GamePhase;
	day: number;
	locations: Record<LocationId, Location$1>;
	economy: Economy;
	supplies: Supplies;
	readyFood: number;
	readyFoodQuality?: number;
	customers: Customer[];
	player: Player;
	stillroom?: StillroomState;
	characters: Record<CharacterId, Character>;
	primaryCharacterId: CharacterId;
	relationships?: RelationshipAssignment[];
	circles?: Partial<Record<CharacterId, HerCircle>>;
	visitingPeople?: PersonVisit[];
	tellings?: Telling[];
	log: LogEntry[];
	logSeq?: number;
	tavernCleanliness: number;
	tavernReputation: TavernReputation;
	patronRecords: PatronRecord[];
	customersServedToday: number;
	servesToday?: {
		count: number;
		qualitySum: number;
		spills: number;
		herSpills?: number; 
		his?: number;
	};
	customersLostToday: number;
	outWhileOpen?: Record<number, number>;
	goldEarnedToday: number;
	facesTonight?: {
		night: number;
		names: string[];
	};
	facesCounted?: {
		men: number;
		women: number;
	};
	stayedHome?: {
		men: number;
		women: number;
	};
	recentDailyEarnings?: number[];
	incomeBreakdownToday: Partial<Record<IncomeCategory, number>>;
	herTipsToday?: number;
	pendingEvent?: PendingEvent;
	barterWith?: string;
	activeScene?: ActiveSceneState;
	relationshipStartSlot?: number;
	suggestedRestUntilSlot?: number;
	situationLastFiredDay?: Record<string, number>;
	pendingRentNotice?: {
		rentDue: number;
		owed: number;
		debtBefore: number;
		debtInterest: number;
		debtAfterInterest: number;
		rentRaisedTo?: number;
		maintenance?: number;
	};
	pendingCollectorVisit?: boolean;
	lastCollectorVisitDay?: number;
	collectorArrivalSlot?: number;
	collectorAskedForHimSlot?: number;
	collectorHandledWhileAway?: boolean;
	collectorPosture?: "cash_first" | "minimize" | "her_call";
	collectorStatedPlan?: PatronInteractionStage;
	collectorNeg?: {
		step: "open" | "offer";
		declined: CollectorDemandId[];
		offered?: CollectorDemandId;
		personalCredit?: number;
		elenaOffered?: boolean;
		elenaStatedPlan?: PatronInteractionStage;
	};
	collectorCrewUnlocked?: boolean;
	lastCollectorCrewShiftDay?: number;
	collectorWarnedDay?: number;
	collectorTruthToldDay?: number;
	collectorTruthAcknowledgedDay?: number;
	collectorReassuredDay?: number;
	collectorPromiseBrokenDay?: number;
	collectorDismissedDay?: number;
	collectorToldMaxStage?: PatronInteractionStage;
	eventsTonight: number;
	gameOver: boolean;
	gameOverReason?: string;
	errandSession?: ErrandSession;
	awayEvents: AwayEventRecord[];
	alertQueue?: Alert[];
	recentAlerts?: AlertHistoryEntry[];
	rescuePending?: {
		sinceSlot: number;
		patronId?: string;
		engineered: boolean;
	};
	ownedOutfits: string[];
	activeShoppingSession?: ShoppingSession;
	supplyTargets?: Record<keyof Supplies, number>;
	supplyPriceLimits?: Partial<Record<keyof Supplies, number>>;
	herTipShare?: TipShare;
	freeWill?: FreeWill;
	hisBusyUntil?: number;
	toneHistory?: PlayerToneEntry[];
	chores?: HisChores;
	soak?: HisSoak;
	hisTrip?: HisTrip;
	bonds?: Bond[];
	companies?: Company[];
	initiative?: Record<string, {
		slot: number;
		day: number;
		count: number;
	}>;
	pendingForcedPatron?: {
		customerId: string;
		openText: string;
		setAtSlot: number;
	};
	lastAnotherPatronNoticedSlot?: number;
	lastHusbandObserverSlot?: number;
	askHistory?: Record<string, number>;
	assertionHistory?: Record<string, number>;
	recentIdleLines?: string[];
	dailyLineFireCounts?: Record<string, number>;
	outreach?: Partial<Record<OutreachDraw, number>>;
	sign?: HouseSign;
	wordCarriedToday?: {
		local: number;
		road: number;
	};
	tradeCarriedToday?: number;
	tillTheft?: {
		night: number;
		thief: string;
		gold: number;
		seenBy?: string;
		told: boolean;
	};
	scenarios?: ScenarioState;
	tavern?: TavernState;
	narrationMemory?: NarrationMemory;
	weather?: WeatherDay;
	world?: WorldSetting;
	rngState?: number;
	madeWithModules?: ReadonlyArray<{
		id: string;
		name: string;
		version?: string;
	}>;
	modState?: Readonly<Record<string, unknown>>;
	modSavedVersion?: Readonly<Record<string, number>>;
	modPicture?: {
		readonly id: string;
	};
	modOutfitBases?: Readonly<Record<string, string>>;
	proximityMode?: boolean;
}
export interface OtherLine {
	byCategory: Record<string, LatitudeRead>;
	since: number;
	playerKnows?: boolean;
	lastSaidDay?: number;
	endedDay?: number;
}
export type PatronBond = Pick<PatronRecord, "name"> & Partial<Omit<PatronRecord, "name">>;
export type PatronTonight = Pick<Customer, "id"> & Partial<Omit<Customer, "id">>;
export type HerHeld = Partial<Pick<GameState, "eventsTonight" | "askHistory" | "assertionHistory" | "rescuePending" | "pendingForcedPatron" | "suggestedRestUntilSlot" | "herTipsToday" | "herTipShare" | "activeShoppingSession" | "toneHistory">>;
export interface PatronRecord {
	name: string;
	sex?: "f" | "m";
	womanKind?: WomanPatronKind;
	faceId?: string;
	husband?: string;
	toldToWashDay?: number;
	age?: number;
	prefs?: Preferences;
	patronType: PatronType;
	intent?: PatronIntent;
	tacticStyle?: PatronTacticStyle;
	boldness: number;
	charm: number;
	visitCount: number;
	visitCountedNight?: number;
	lastVisitDay: number;
	moment?: {
		reached: number;
		slot: number;
	};
	leftOff?: {
		floor?: {
			rung: PatronInteractionStage;
			night: number;
		};
		private?: {
			rung: PatronInteractionStage;
			night: number;
		};
	};
	lastArrivedSlot?: number;
	lastLeftSlot?: number;
	arrivalsTonight?: {
		day: number;
		count: number;
	};
	turnedOut?: {
		count: number;
		night: number;
		welcomeLast?: number;
		by?: "her";
	};
	packKnownNight?: number;
	placesBeen?: LocationId[];
	maxStageReached: PatronInteractionStage;
	totalTipped: number;
	fortune?: {
		value: number;
		night: number;
	};
	money?: {
		home: number;
		carried: number;
		night: number;
	};
	herReadOfMeans?: {
		gold: number;
		seen: number;
	};
	platonic: number;
	romantic: number;
	sexual: number;
	personaTags?: PersonaTag[];
	firedBeats?: string[];
	mistreatmentCount?: number;
	lastMistreatmentDay?: number;
	deceptionCount?: number;
	maxOfferTierAccepted?: number;
	askedYou?: {
		rung: PatronInteractionStage;
		answer: "yes" | "no";
		night: number;
	};
	heardHimWonder?: {
		rung: PatronInteractionStage;
		night: number;
	};
	chemistry?: number;
	attributes?: CharacterAttributes;
	kindnessCount?: number;
	herObjectionDay?: number;
	establishedFacts?: string[];
	rememberedDetail?: {
		id: string;
		night: number;
		askedNight?: number;
	};
	invitedBack?: {
		night: number;
		warmth: number;
	};
	reaches?: Partial<Record<PatronInteractionStage, ReachMemory>>;
	answers?: AnswersByAsker;
	pushedIn?: PushInMemory;
	beliefs?: Beliefs;
	pretextsTold?: Partial<Record<PretextId, number>>;
	mind?: MindMemory;
	work?: PatronWork;
}
export type LedgerKind = "coin" | "grace" | "crew" | "errand" | "company" | "her" | "stiffed";
export interface LedgerEntry {
	night: number;
	hour: number;
	found: "him" | "her" | "nobody";
	paid: number;
	kind?: LedgerKind;
}
export interface PatronWork {
	trade: "collector";
	displayName: string;
	named?: boolean;
	loyalty: number;
	cut: number;
	busyNights: number[];
	ledger: LedgerEntry[];
	wants?: "her" | "power";
}
export interface PushInMemory {
	times: number;
	lastNight: number;
}
export interface NosTonight {
	night: number;
	byMan: Partial<Record<string, Array<{
		step: number;
		wear: number;
		offended?: true;
		slot?: number;
	}>>>;
}
export interface ReachMemory {
	nights: number;
	lastNight: number;
	lastAnswer: "yes" | "no";
	yesNights?: number;
	firstNight?: number;
	recent?: ("yes" | "no")[];
}
export interface WifeAndMen {
	propositionPressure?: {
		count: number;
		lastSlot: number;
		tempted: number;
		distressed: number;
		pressers?: Array<{
			id: string;
			name: string;
			rung: PatronInteractionStage;
			refused: boolean;
		}>;
	};
	pendingAccusation?: {
		reason: "aftermath" | "exposure";
	};
	lastAffectionSlot?: number;
	lastSawHimSlot?: number;
	reaches?: Reach[];
	otherLines?: Record<string, OtherLine>;
	lastPatronContext?: LastPatronContext;
	pendingPrompt?: PendingPrompt;
	annoyance: number;
	otherHandsNight?: number;
	pushInLesson?: PushInMemory;
	nosTonight?: NosTonight;
	obliviousPretexts?: Record<string, {
		count: number;
		lastDay: number;
		lastAsker?: string;
		realizedDay?: number;
		byHusband?: boolean;
	}>;
	coverHeld?: {
		by: string;
		cover: string;
		room: LocationId;
		slot: number;
		who?: string;
	};
	leavingState?: LeavingState;
	leavingConfrontationFiredDay?: number;
	leavingConfrontationAnsweredDay?: number;
	ignoredBetrayalDays?: number[];
	lastDareSlot?: number;
	lastDareRefusalSlot?: number;
	daresAcceptedToday?: number;
	exploreAsk?: {
		day: number;
		step: number;
		answer: "yes" | "not_yet" | "no";
	};
	leftAlone?: LeftAlone;
	patronBonds?: PatronBond[];
	patronsTonight?: PatronTonight[];
	held?: HerHeld;
	pendingReaction?: {
		lpc: LastPatronContext;
		openedAtSlot: number;
		expiresAtSlot: number;
		resolved?: boolean;
	};
	amends?: AmendsState;
	directivesSpoken?: Array<{
		id: string;
		day: number;
		times: number;
	}>;
	discreetWord?: {
		day: number;
	};
}
export type MomentAnswer = "sent" | "encouraged" | "watched" | "stepped_in" | "waved_off" | "absent" | "walked_in";
export type MomentKnowledge = "saw" | "was_told" | "none";
export type MomentVoice = "called_out" | "tested" | "wondered" | "confessed" | "partial" | "denied" | "told";
export type MomentReply = "meant" | "not_that_far" | "stop" | "silence" | "asked_her" | "asked_feel" | "asked_why" | "tell_me" | "not_now";
export interface Moment {
	dismissal?: ActivePatronInteraction["dismissal"];
	id: string;
	day: number;
	slot: number;
	patronName: string;
	patronId?: string;
	stage: PatronInteractionStage;
	gropePlace?: GropePlace;
	location: LocationId;
	sheInitiated: boolean;
	forced: boolean;
	answer: MomentAnswer;
	readAtTime: {
		restriction: number;
		restrictionClarity: number;
		encouragement: number;
		encouragementClarity: number;
		drifted: boolean;
	};
	feeling?: {
		emotion: Emotion;
		intensity: number;
	};
	knowledge: MomentKnowledge;
	raised?: {
		by: "her" | "him";
		day: number;
		voice: MomentVoice;
		slot?: number;
	};
	walkIn?: {
		his: string;
		hers: string;
	};
	agreed?: true;
	heWasOut?: boolean;
	reply?: MomentReply;
	first?: FirstAct;
	keptOn?: number;
	acts?: MomentAct[];
	told?: {
		day: number;
		heldBack: {
			stage: PatronInteractionStage;
			how: Exclude<TellingHow, "told">;
		}[];
	};
	keptGoingAtDoor?: boolean;
	spied?: {
		stage: PatronInteractionStage;
	};
	seenBy?: string[];
	caught?: {
		day: number;
		by: string;
		stage: PatronInteractionStage;
		how: Exclude<TellingHow, "told">;
		talked?: number;
	};
}
export interface MomentAct {
	stage: PatronInteractionStage;
	slot?: PrimarySexSlot;
}
export type TellingHow = "told" | "softened" | "left_out";
export interface TellingBeat extends MomentAct {
	momentId: string;
	how: TellingHow;
}
export type FirstAct = "groping" | "under_her_clothes" | "her_hand" | "her_mouth" | "sex";
export type ReckoningStance = "quiet" | "thrilled" | "torn" | "mortified" | "numb" | "settled";
export interface FirstWithAnother {
	day: number;
	slot: number;
	partner: string;
	seen: boolean;
	given: boolean;
}
export interface IntimateTallyPartner {
	partner: string;
	partnerType: IntimateEncounter["partnerType"];
	total: number;
	orgasms: number;
	lastDay: number;
	lastSlot: number;
	lastReception: IntimateEncounter["reception"];
	lastActId: string;
	acts: Record<string, number>;
}
export interface IntimateTallyAct {
	actId: string;
	total: number;
	withPlayer: number;
	withOthers: number;
	orgasms: number;
	lastDay: number;
	lastSlot: number;
	lastReception: IntimateEncounter["reception"];
	lastPartner: string;
}
export interface IntimateTally {
	partners: Record<string, IntimateTallyPartner>;
	acts: Record<string, IntimateTallyAct>;
}
export interface IntimateEncounter {
	actId: string;
	partner: string;
	partnerType: "player" | "patron" | "stranger";
	day: number;
	slot: number;
	reception: "eager" | "willing" | "hesitant" | "reluctant" | "paid";
	orgasmed: boolean;
	climaxes?: number;
	herPleasure?: number;
	husbandWitnessed?: boolean;
	pressed?: true;
	herDrink?: number;
	continues?: true;
}
type ResponseType$1 = "accept" | "eager" | "hesitant" | "refuse" | "angry" | "neutral";
export type ShareBedAnswer = "stay" | "sleep" | "no";
export interface EventOutcome {
	targetCharacterId?: CharacterId;
	logText: string;
	important?: boolean;
	response?: ResponseType$1;
	notHim?: {
		man: string;
		margin?: number;
	};
	playerStatDeltas: Partial<CharacterStats>;
	wifeStatDeltas: Partial<CharacterStats>;
	wifeTraitDeltas: Partial<PersonalityTraits>;
	goldChange?: number;
	sourcePatronId?: string;
	tillGold?: number;
	reputationChange?: number;
	removeCustomer?: boolean;
	outfitChange?: WifeOutfit;
	giveOutfit?: string;
	outfitChangeBy?: "him";
	exposureChange?: Partial<WifeExposure>;
	latitudeWrites?: Array<{
		category: string;
		side: "encouragement" | "restriction";
		signal: number;
		clarity: number;
		source: LatitudeSource;
		contradicts?: boolean;
		patronId?: string;
		scope?: "patron" | "marital";
	}>;
	scene?: WifeScene;
	startScene?: SexSceneType;
	startScenePressed?: true;
	startSceneFinish?: AgreedFinish;
	startScenePlace?: TouchPlace;
	trustDelta?: number;
	resentDelta?: number;
	agencyGated?: boolean;
	recordObliviousPretextId?: string;
	obliviousByHusband?: boolean;
	playerToneUsed?: {
		tone: AskTone;
		landed: boolean;
	};
	resentSource?: string;
	trustSource?: string;
	consentChange?: ConsentLevel;
	becomeLovers?: boolean;
	shareBed?: {
		bed: "hers" | "his";
		answer: ShareBedAnswer;
		room: LocationId;
		night: number;
		close: number;
	};
	patronMistreated?: {
		name: string;
		kind: StrikeKind;
	};
	patronKindness?: boolean;
	paidOfferAccepted?: {
		customerId: string;
		tierRank: number;
		startsScene?: "sex" | "handjob";
		prepaidGold?: number;
	};
	selfConceptDeltas?: Partial<PersonalityTraits>;
	natureShifts?: Partial<PersonalityTraits>;
	revealLatentTrait?: string;
	roomHerReason?: string;
	answered?: {
		asker: PersonRef;
		category: string | null;
		outcome: AnswerOutcome;
		rung?: string;
		refusal?: boolean;
		act?: string;
	};
	affinityDeltas?: AffinityDeltas;
	narrationIds?: string[];
	remarkId?: string;
	opens?: {
		move: "hint";
		momentId: string;
	};
	feelingTriggers?: Array<{
		emotion: Emotion;
		intensity: number;
		source: string;
		blurb?: string;
		durationSlots?: number;
		shaped?: boolean;
		target?: FeelingTarget;
	}>;
	drinkConsumed?: "beer" | "wine";
	dareTier?: "social" | "flirty" | "spicy" | "sexual" | "edge";
	dareId?: string;
	intimateCommandId?: string;
	thenScene?: SexSceneType;
	verbalAskId?: string;
	arousalContext?: {
		source: string;
		patronName?: string;
		distress?: boolean;
		ignoreAttraction?: boolean;
		ignoreHabituation?: boolean;
		latentFit?: number;
	};
	personRegardDelta?: {
		herId?: CharacterId;
		personId: string;
		delta: number;
	};
	personBeliefWrite?: {
		herId?: CharacterId;
		personId: string;
		rung: BeliefRung;
		thinksHeKnows?: boolean;
	};
}
declare const GOOD_THEMES: readonly [
	"kindness",
	"good_time",
	"intimacy"
];
declare const BAD_THEMES: readonly [
	"hurt",
	"pressure",
	"shame",
	"betrayal"
];
export type GoodTheme = typeof GOOD_THEMES[number];
export type BadTheme = typeof BAD_THEMES[number];
export type MemoryTheme = GoodTheme | BadTheme;
export type MemorySource = "lived" | "saw" | "told";
export type DefiningKind = "first" | "line_crossed" | "caught" | "step_in" | "betrayal_found" | "heavy";
export interface Episode {
	about: string;
	theme: MemoryTheme;
	weight: number;
	day: number;
	slot: number;
	what: string;
	source: MemorySource;
	defining?: DefiningKind;
}
export interface GistEntry {
	n: number;
	weight: number;
	peak: number;
	first: number;
	last: number;
	lived?: number;
	livedLast?: number;
}
export type Gist = Partial<Record<MemoryTheme, GistEntry>>;
export interface Memories {
	episodes: Episode[];
	gist: Record<string, Gist>;
	asOf?: number;
}
export interface WhatIfSaid {
	day: number;
	man: string;
	category: string;
	said: string;
	stance: string;
}
export interface WeekSnapshot {
	day: number;
	trust: number;
	desire: number;
	resentment: number;
	openness: number;
	confidence: number;
	standard: PersonalityTraits;
	consent: ConsentLevel;
	reckoning?: ReckoningStance;
	strain: number;
}
export interface WifeMemory {
	roomHerReason?: {
		room: LocationId;
		slot: number;
		band: IndecencyBand;
	};
	lastResponse?: string;
	lastResponseType?: ResponseType$1;
	lastResponseSlot?: number;
	innerThought?: string;
	innerThoughtType?: InnerThoughtType;
	innerThoughtSlot?: number;
	recentThoughtIds?: string[];
	lastVoiceSlot?: number;
	recentVoiceLines?: string[];
	lastRemarkResponse?: ResponseType$1;
	lastRemarkResponseText?: string;
	lastRemarkResponseSlot?: number;
	actionMemory?: {
		channels: Partial<Record<string, {
			perId: Partial<Record<string, number>>;
			any: number;
		}>>;
		lastSlot: number;
	};
	confessionHistory?: ConfessionEntry[];
	notedMoments?: NotedMoment[];
	moments?: Moment[];
	momentRaisedNight?: number;
	telling?: {
		day: number;
		beats: TellingBeat[];
		next: number;
		asked?: boolean;
	};
	firstsWithOthers?: Partial<Record<FirstAct, FirstWithAnother>>;
	reckoningSaid?: {
		stance: ReckoningStance;
		act?: FirstAct;
		day: number;
	};
	weeks?: WeekSnapshot[];
	whatIfSaid?: WhatIfSaid[];
	intimateHistory?: IntimateEncounter[];
	intimateTally?: IntimateTally;
	memory?: Memories;
}
export type WifeLeanId = "surprise" | "ntr" | "nts" | "both" | "neither";
export type LeanPickId = WifeLeanId | "custom";
export interface LeanMix {
	readonly loyalty: number;
	readonly honesty: number;
	readonly modesty?: number;
	readonly wanting?: number;
}
export type AttributeBias = Partial<Record<keyof CharacterAttributes, number>>;
export type SliderRowId = "libido" | "wit" | "strength" | "charm" | "confidence" | "vigor" | "modesty" | "wanting" | "loyalty" | "honesty" | "caution" | "heart" | "sexLove" | "beingWatched" | "control" | "oral" | "rough" | "romanceFirst" | "drinking" | "severalMen" | "siblings" | "homeDistance";
export type ChoiceRowId = "raisedBy" | "heartBefore" | "together";
declare const FATE = "fate";
export type WifePicks = Partial<Record<SliderRowId, number | typeof FATE>> & Partial<Record<ChoiceRowId, string>>;
export type LatentTrait = "latent_exhibitionist" | "latent_submissive" | "latent_dominant" | "latent_masochist" | "latent_voyeur" | "breaks_under_pressure" | "true_prude" | "romance_starved" | "guilt_eroticizer" | "cold_pragmatist" | "easily_intoxicated" | "public_thrill_seeker" | "jealousy_kindled" | "self_protective" | "wary_of_drinks" | "likes_cheating" | "enjoys_making_him_jealous" | "wants_to_be_corrupted" | "latent_self_pleasure";
export type BackstoryLeans = Partial<Record<string, {
	answer: string;
	share: number;
}>>;
export type LookSlotId = "hairColor" | "hairLength" | "hairStyle" | "eyeColor" | "skin" | "build" | "bust" | "figure";
export type WifeLook = Record<LookSlotId, string> & {
	marks: string[];
};
export interface TraitRange {
	min: number;
	max: number;
}
export interface WifeArchetype {
	id: string;
	name: string;
	shortname: string;
	tagline: string;
	backstory: string;
	taglineNotWife?: string;
	backstoryNotWife?: string;
	startingTraits: {
		openness: TraitRange;
		confidence: TraitRange;
	};
	raising?: number;
	together?: Together;
	biasedLatents: {
		likely: LatentTrait[];
		suppressed?: LatentTrait[];
	};
	attributeBias?: AttributeBias;
	backstoryPins?: Partial<Record<string, string>>;
	backstoryLeans?: BackstoryLeans;
	personality?: WifePicks;
	personalitySeed?: number;
	imageBase: string;
	age?: number;
	look?: Partial<WifeLook>;
	imageNegative?: string;
	imageCheckpoint?: string;
	wardrobe?: readonly string[];
}
export type AgreementTerm = "only_when_im_there" | "not_the_regulars" | "only_men_you_like" | "not_in_our_house" | "not_where_seen" | "tell_me_after";
export type HerTerm = AgreementTerm | {
	kind: "one_man";
	name: string;
} | {
	kind: "the_one";
};
export type AgreementOpening = "closed" | "wondering" | "see" | "yours";
export interface Agreement {
	opening: AgreementOpening;
	line?: string;
	limited?: true;
	terms: AgreementTerm[];
	herTerms: HerTerm[];
	day: number;
	except?: string[];
	keptFrom?: string[];
	heldHimDay?: number;
}
export type CharacterId = string & {
	readonly __brand: "CharacterId";
};
export type Character = Wife;
export interface Wife extends WifeDay, WifeDress, WifeBody, WifeMind, WifeAndMen, WifeMemory {
	staffDuty?: "auto" | "floor" | "clean" | "cook";
	id?: CharacterId;
	name: string;
	archetypeId?: string;
	generatedArchetype?: WifeArchetype;
	lean?: LeanPickId;
	leanMix?: LeanMix;
	agreement?: Agreement;
	raising?: number;
	ourPast?: OurPast;
	picks?: WifePicks;
	kinOf?: {
		of: CharacterId;
		personId: string;
	};
	age?: number;
	prefs?: Preferences;
}
export type Together = "weeks" | "months" | "year" | "years";
export interface OurPast {
	together: Together;
	heart?: string;
}
export type LocationId = "taproom" | "back_room" | "bedroom" | "elena_room" | "staff_room" | "upstairs_hall" | "upstairs_room_2" | "bathhouse" | "bathroom" | "market" | "side_job" | "merchant" | "wilds" | "kitchen" | "village";
export type ActorId = string;
export interface BackRoomParty {
	occupiedBy: "town_watch" | "merchants" | "soldiers" | "nobles" | "smugglers";
	flavour?: "quiet_pair";
	endSlot: number;
	startedAtSlot: number;
	mood: number;
	drinksServed: number;
	lastBeatSlot?: number;
	stockOutTold?: boolean;
	interruptOfferedThisVisit?: boolean;
	doorOpen?: boolean;
	memberIds: string[];
}
export interface PrivateAsk {
	room: LocationId;
	by: "him" | "her" | "husband";
	rung?: PatronInteractionStage;
	doorLine?: string;
	answered?: boolean;
	reason?: string;
}
export interface PrivatePatronSession {
	customerId: string;
	characterId: CharacterId;
	customerName: string;
	startedAtSlot: number;
	returnAtSlot: number;
	room?: LocationId;
	minutes?: number;
	paid?: boolean;
	doorOpen?: boolean;
	knockedIds?: string[];
	sawHerGoIds?: string[];
}
interface Location$1 {
	occupants: ActorId[];
	meta?: {
		party?: BackRoomParty;
		privatePatron?: PrivatePatronSession;
		peek?: {
			by: ActorId;
			untilSlot: number;
		};
	};
}
export type ChoreKind = "clean_taproom" | "cook" | "clean_back_room";
export interface ChoreWork {
	minutes: number;
	minutesLeft: number;
}
export interface HisSoak {
	room: LocationId;
	minutes: number;
	minutesLeft: number;
	from?: LocationId;
}
export interface HisTrip {
	kind: "privy" | "bite";
	room: LocationId;
	from: LocationId;
	minutes: number;
	minutesLeft: number;
}
export interface HisChores {
	at?: ChoreKind;
	work: Partial<Record<ChoreKind, ChoreWork>>;
	through?: ChoreKind;
}
export type PatronInteractionStage = "chatting" | "flirting" | "light_touch" | "bold_touch" | "groping" | "intimate" | "handjob_patron" | "blowjob_patron" | "rubbing_patron" | "sex_patron";
declare const SEXUAL_STAGE_ORDER: readonly [
	"groping",
	"intimate",
	"handjob_patron",
	"blowjob_patron",
	"rubbing_patron",
	"sex_patron"
];
export type SexualStage = typeof SEXUAL_STAGE_ORDER[number];
export type GroupSlot = "mouth" | "hand" | "breasts" | "behind" | "rubbing" | "inside" | "inside_anal" | "astride" | "watching";
export type SceneRequestAct = 
{
	ask: "join";
	place?: GroupSlot;
} | {
	ask: "go_in";
	hole: "vaginal" | "anal";
}
 | {
	ask: "give_place";
} | {
	ask: "step_back";
}
 | {
	ask: "her_act";
	place: GroupSlot;
}
 | {
	ask: "let_me_in";
	act: SexSceneType;
};
export interface SceneRequestAsked {
	speaker: PersonRef;
	doer: PersonRef;
	receiver: PersonRef;
	act: SceneRequestAct;
	mode: "ask" | "tell";
}
export interface SceneRequestNo extends SceneRequestAsked {
	by: PersonRef;
	slot: number;
	presses: number;
	offended?: true;
	herSaid?: {
		spot: GroupSlot;
		hesitant?: true;
	};
}
export type PrimarySexSlot = "inside" | "astride" | "inside_anal";
export type PatronOpening = "chatting" | "flirting" | "light_touch";
export type GropePlace = "breasts" | "under_skirt";
export interface OpportunismSpent {
	lineUpTried?: boolean;
	pushInTried?: boolean;
	pushInCaughtAtSlot?: number;
	linedUpAtSlot?: number;
}
export type PatronActivityType = "conversation" | "drinking_game" | "arm_wrestling" | "storytelling";
export interface ActiveBathhouseActivity {
	characterId: CharacterId;
	customerId: string;
	customerName: string;
	serviceId: string;
	startedAtSlot: number;
	completesAtSlot: number;
	goldOnCompletion: number;
	paymentTag: string;
	currentBeat?: string;
	nextBeatAtSlot?: number;
	sideMomentsFired?: string[];
}
export type StageEntryWay = "ladder" | "self" | "lunge" | "override" | "opportunism" | "pretext" | "ask" | "act" | "handoff" | "road";
export type LateralActKind = "cunnilingus" | "self_stroke";
export interface ActivePatronInteraction {
	afterParty?: boolean;
	dismissal?: { tried: boolean; task: "clean" | "space"; answer: "obey" | "ignore" | "object" };
	barOrderAnswered?: boolean;
	kind?: "patron_led" | "solo" | "husband_led";
	characterId: CharacterId;
	customerId: string;
	customerName: string;
	contact: SceneAct<string, GropePlace>;
	opening?: PatronOpening;
	activity: PatronActivityType;
	abed?: true;
	ticksElapsed: number;
	enteredAtEdge?: boolean;
	elenaComfort: number;
	patronBoldness: number;
	patronCharm: number;
	playerEncouragements: number;
	wavedOff?: {
		slot: number;
		distress: number;
	};
	notWhileHeWatches?: number;
	keptGoingAtDoor?: boolean;
	heSaw?: {
		openly?: PatronInteractionStage;
		throughTheGap?: PatronInteractionStage;
		openlySince?: number;
		watchedLong?: PatronInteractionStage;
	};
	startedAtSlot: number;
	stageBy?: StageEntryWay;
	stageFrom?: PatronInteractionStage;
	actsHad?: {
		stage: PatronInteractionStage;
		slot?: PrimarySexSlot;
	}[];
	stalled: number;
	goldEarned?: number;
	deal?: {
		act: "sex_patron" | "handjob_patron";
		gold: number;
	};
	playerEngaged?: boolean;
	recentTextIndices?: number[];
	recentTacticIds?: string[];
	lastTacticId?: string;
	lastSpecificAskSlot?: number;
	lateralAct?: {
		kind: LateralActKind;
		untilSlot: number;
	};
	lastLateralActSlot?: number;
	herOwnHandSince?: number;
	redress?: {
		holdUntilSlot?: number;
		lastContestSlot?: number;
	};
	given?: AcceptanceCategoryHint[];
	refusedExplicitFavorIds?: string[];
	acceptedExplicitFavorIds?: string[];
	patronExposed?: boolean;
	watchedHimStroke?: boolean;
	crowdPatronIds?: string[];
	resumeRefused?: true;
	doorKnockerIds?: string[];
	joinedPatronIds?: string[];
	opportunism?: Record<string, OpportunismSpent>;
	joinedPatronSlots?: Record<string, GroupSlot>;
	joinedSlotsHad?: Record<string, GroupSlot[]>;
	gropedAt?: GropePlace[];
	gropeRefused?: GropePlace[];
	elenaInitiated?: boolean;
	initiatedFor?: MotiveId;
	husbandSentPrivate?: boolean;
	husbandLine?: AcceptanceCategory;
	selfEscalatedToStage?: PatronInteractionStage;
	lastWifeInviteSlot?: number;
	lookToYou?: {
		customerId: string;
		hole: "vaginal" | "anal";
		sinceSlot: number;
	};
	askOfYou?: SceneRequestAsked & {
		sinceSlot: number;
	};
	requestNos?: SceneRequestNo[];
	lastBuyDrinkSlot?: number;
	pressureLevel?: number;
	hasBeenRefused?: boolean;
	coercedSinceSlot?: number;
	saidNothing?: boolean;
	lastPressureTacticSlot?: number;
	wasPressuredIntoStage?: boolean;
	pressedJoinerIds?: string[];
	backRoomProposedThisInteraction?: boolean;
	privateAsk?: PrivateAsk;
	waitsForHim?: {
		category: AcceptanceCategory;
		target?: PatronInteractionStage;
		slot?: PrimarySexSlot;
		hers?: boolean;
		by?: StageEntryWay;
		oblivious?: string;
		atSlot: number;
	};
	askedHim?: Partial<Record<AcceptanceCategory, "let" | "stop">>;
	lastCrowdReactionSlot?: number;
	lastBystanderBehaviorSlot?: number;
	seenBy?: WitnessMarks;
	pretextOblivious?: string;
	finishedParticipantIds?: string[];
	afterglow?: PatronAfterglow;
}
export interface PatronAfterglow {
	sinceSlot: number;
	untilSlot: number;
	his: string;
	her: string;
	connection: number;
	witnessed: boolean;
}
export type LodgerBusiness = "mason" | "carter" | "merchant" | "journeyman" | "own_affairs";
export interface NightReach {
	attempts: number;
	refusals: number;
	accepted?: number;
	open?: boolean;
	peak?: PatronInteractionStage;
	leftAtSlot?: number;
}
export interface TavernReputation {
	service: number;
	notoriety: number;
	shelfWord?: number;
	tradeWord?: number;
	richWord?: number;
	renown: number;
	heard?: HeardWord[];
}
export type HouseAxis = "service" | "fame" | "scandal";
export type OutreachDraw = "bill" | "hail" | "sign" | "crier" | "stall";
export type SignGood = TradeRow | "company";
export interface HouseSign {
	goods: SignGood[];
	upFromNight: number;
	disappointed?: number;
	herWord?: "took" | "minded";
}
export interface HeardWord {
	axis: HouseAxis;
	kind: "hearsay" | "brag" | "asked_you";
	band: number;
	night: number;
	who: string;
	text: string;
}
export type RoomListing = "closed" | "respectable" | "discreet";
export interface RoomRenter {
	name: string;
	personaTag: PersonaTag;
	abedUntilSlot?: number;
	customerId?: string;
	business?: LodgerBusiness;
	outAtSlot?: number;
	outUntilSlot?: number;
	carried?: Pick<Customer, "walletGold" | "designs">;
	rentPaid: number;
	upstairsEncounter?: boolean;
	turnedInForNight?: boolean;
	upstairsWasIntimate?: boolean;
	upstairsLookIn?: boolean;
	wifeStayedNight?: boolean;
	upstairsPeakStage?: PatronInteractionStage;
	nightsRemaining?: number;
	paidAhead?: {
		gold: number;
		nights: number;
	};
	nightReach?: NightReach;
	visitCount?: number;
	seenTo?: {
		count: number;
		night: number;
	};
}
export interface TavernState {
	house?: HouseState;
	hasRoom: boolean;
	roomListing: RoomListing;
	tonightRenter?: RoomRenter;
	renterHistory?: Record<string, number>;
	backRoomReady?: boolean;
	quality?: number;
	qualityUpgrades?: string[];
	hasBathhouse?: boolean;
	hasRoom2?: boolean;
	tonightRenter2?: RoomRenter;
}
export interface CollectorVisitUndo {
	lastCollectorVisitDay?: number;
	crewUnlocked?: boolean;
}
export type HouseGrade = "yes" | "known" | "notyet" | "no";
export interface HouseAnswer {
	level: number;
	grade: HouseGrade;
	says: string;
	day: number;
}
export interface HouseState {
	plan: HousePlan;
	draft?: HousePlan;
	heard: Partial<Record<HouseLine, HouseAnswer>>;
	talk?: {
		plan: HousePlan;
		lines: HouseLine[];
		at?: HouseLine;
		pressed: HouseLine[];
	};
}
export type StrikeKind = "grabbed" | "exposed" | "held_on" | "pressed" | "finished_on_her" | "went_further" | "hurt_her" | "offer" | "offended" | "story" | "drunk_crude" | "crude_remark" | "insulted" | "stared";
export interface StrikeAgainstHer {
	slot: number;
	kind: StrikeKind;
	characterId?: CharacterId;
	seen: boolean;
}
export type CustomerStatus = "arrived" | "greeted" | "ordered" | "drinking" | "wants_more" | "leaving" | "gone";
export type OrderType = "food" | "beer" | "wine" | "food_and_beer" | "food_and_wine";
export type CustomerMood = "great" | "good" | "neutral" | "annoyed" | "angry";
export type PatronType = "regular" | "charmer" | "drunk_bold" | "nobleman" | "rogue" | "wealthy_pervert";
export type PhysicalOverrideKind = "none" | "yielded" | "held_off" | "ejected" | "relents" | "trouble";
export type PatronIntent = "drink_only" | "talk_only" | "flirt_curious" | "interested" | "predatory";
export type PatronTacticStyle = "warm_builder" | "drink_pusher" | "smooth_charmer" | "lap_grabber" | "transactional";
export type PersonaTag = "recently_widowed" | "traveling_merchant" | "ex_soldier" | "local_farmer" | "young_bachelor" | "married_man_alone" | "noble_slumming" | "clergy_off_duty" | "journeyman_artisan" | "traveling_bard" | "town_drunk" | "adventurer";
export interface CustomerFlirts {
	lastSlot: number;
	lines: string[];
	herNos?: {
		weight: number;
		slot: number;
	};
	stepIn?: {
		weight: number;
		slot: number;
	};
}
export type WomanPatronKind = "local_wife" | "widow" | "traveller" | "adventurer";
export interface Customer {
	courting?: {id: string; slot: number};
	courtingDone?: boolean;
	penisSize?: 0 | 1 | 2 | 3 | 4 | null;
	id: string;
	name: string;
	sex?: "f" | "m";
	womanKind?: WomanPatronKind;
	faceId?: string;
	husband?: string;
	cameWith?: string;
	status: CustomerStatus;
	mood: CustomerMood;
	order: OrderType | null;
	patience: number;
	maxPatience: number;
	stayTimer: number;
	roundsOrdered: number;
	maxRounds: number;
	tab: number;
	arrivedAtSlot: number;
	servedBy?: "player" | "wife";
	servedQuality?: number;
	boldness: number;
	charm: number;
	attributes?: CharacterAttributes;
	attributeEffects?: AttributeEffect[];
	climaxSlots?: number[];
	derangement?: number;
	derangementPeak?: number;
	mind?: MindMemory;
	patronType: PatronType;
	walletGold: number;
	fortune?: number;
	designs?: "till";
	cups?: Array<{
		slot: number;
		weight: number;
	}>;
	intent: PatronIntent;
	intentEvolved?: boolean;
	sawHerBare?: boolean;
	sawThemGoIn?: number;
	turnedFromTheirDoor?: number;
	cameWithParty?: {
		kind: BackRoomParty["occupiedBy"] | NonNullable<BackRoomParty["flavour"]>;
		at: number;
	};
	personaTags?: PersonaTag[];
	tradeAskedThisVisit?: boolean;
	soldTonight?: Partial<Record<string, number>>;
	tradeNetTonight?: number;
	haggleRefusals?: number;
	packClosed?: boolean;
	flirts?: CustomerFlirts;
	boughtTonight?: Partial<Record<string, number>>;
	hadInteractionThisVisit?: boolean;
	tacticStyle: PatronTacticStyle;
	strikesTonight?: StrikeAgainstHer[];
	offersTurnedDown?: number;
	forceDecidedTonight?: PhysicalOverrideKind;
	lastPaidOfferSlot?: number;
	lastCheckedOnSlot?: number;
	isResident?: boolean;
	leftAtSlot?: number;
	drawnBy?: OutreachDraw;
	signChecked?: boolean;
	bathReturnSlot?: number;
	bathEnteredSlot?: number;
	bathhouseServicesThisVisit?: string[];
	privyAtSlot?: number;
	chemistry?: number;
	kindnessTonight?: number;
	keptClearUntilSlot?: number;
	settledAtSlot?: number;
	answersTonight?: AnswersByAsker;
	isCollector?: boolean;
}
export interface LeavingState {
	leavingOnDay: number;
	startedDay: number;
}
export type IncomeCategory = "admissions" | "service" | "tips" | "paid_offers" | "room_rent" | "bathhouse" | "back_room" | "errands" | "shelf" | "situations" | "dares" | "scenarios" | "other";
export type TipShare = "none" | "quarter" | "half" | "all";
export interface Supplies {
	food: number;
	beer: number;
	wine: number;
}
export interface Economy {
	gold: number;
	weeklyRent: number;
	debt: number;
	lastRentDay?: number;
	marketPriceMult?: Record<keyof Supplies, number>;
	collectorStallStreak?: number;
}
export type TownErrand = "stall" | "cry" | "hail";
export type Affordance = 
"bar"
 | "tables"
 | "hearth"
 | "stairs"
 | "bed"
 | "seating"
 | "water"
 | "open_sky"
 | "public_floor"
 | "shut_door"
 | "privy";
export type TacticId = "buy_her_drink" | "sweet_compliment" | "crude_remark" | "surprise_grope" | "surprise_self_stroke" | "claim_her" | "whispered_offer" | "offer_gold" | "take_to_back" | "drag_into_lap" | "pet_name" | "demand_kiss" | "patron_cums_on_her" | "keep_pushing" | "gentle_persistence" | "flash_tits" | "lift_skirt" | "sit_on_lap" | "show_tongue" | "twirl" | "pose_dance";
export type VerbMode = "ask" | "try" | "tell";
export type VerbId = "sit_with" | "pour_a_cup" | "ask_about_them" | "get_up" | "call_over" | "ask_how" | "thank" | "joke" | "compliment" | "flirt" | "tease" | "talk_dirty" | "scold" | "hug" | "hold_hand" | "rub_shoulders" | "brush_hair" | "cuddle" | "kiss" | "grope_backside" | "grope_breasts" | "touch_between_legs" | "hand_on_cock" | "ask_about_day" | "pour_ale" | "pour_wine" | "ask_drink_less" | "ask_stay_the_night" | "ask_her_to_stay" | "ask_handjob" | "ask_titfuck" | "ask_go_down" | "ask_blowjob" | "ask_sex" | "ask_rough" | "ask_anal" | "ask_public" | "ask_facial" | "ask_swallow" | `his:${TacticId}` | `his_rung:${PatronInteractionStage}` | `scene:${string}` | `come_with_me:${string}` | `req:${SceneRequestAct["ask"]}` | "have_a_word"
 | `mod:${string}`;
export interface VerbAbout {
	receiver: PersonRef;
	act: SceneRequestAct;
}
export type Cheat = {
	kind: "gold";
	amount: number;
} | {
	kind: "skill";
	skill: SkillId;
} | {
	kind: "magic";
	axis: "control" | "power";
}
 | {
	kind: "potion";
	property: string;
} | {
	kind: "her_man";
	name: string;
	stat: "visits" | "like" | "heart" | "lust";
	up: boolean;
} | {
	kind: "her_nature";
	trait: "openness" | "confidence";
	up: boolean;
}
 | {
	kind: "kin_visit";
	personId: string;
};
export type PlayerAction = {
	type: "greet";
	customerId: string;
} | {
	type: "take_order";
	customerId: string;
} | {
	type: "serve";
	customerId: string;
} | {
	type: "apologize_out_of_stock";
	customerId: string;
} | {
	type: "cook";
} | {
	type: "clean";
}
 | {
	type: "wait";
	minutes?: number;
	until?: "customer" | "done" | "needed";
}
 | {
	type: "talk_to_wife";
	characterId?: CharacterId;
}
 | {
	type: "talk_men_coin";
} | {
	type: "buy_supplies";
	item: keyof Supplies;
	quantity: number;
} | {
	type: "stock_up";
	skip?: Array<keyof Supplies>;
} | {
	type: "set_supply_target";
	item: keyof Supplies;
	value: number;
} | {
	type: "set_supply_price_limit";
	item: keyof Supplies;
	value: number | undefined;
} | {
	type: "set_her_tip_share";
	share: TipShare;
} | {
	type: "pay_debt";
	amount: number;
} | {
	type: "open_tavern";
	adultsOnly?: boolean;
} | {
	type: "finish_hosting";
	id: string;
} | {
	type: "end_day";
} | {
	type: "resolve_event";
	choiceId: string;
} | {
	type: "wife_topic";
	topicId: string;
	targetCustomerId?: string;
} | {
	type: "scene_action";
	actionId: string;
} | {
	type: "patron_interaction_choice";
	choiceId: string;
}
 | {
	type: "sleep";
	underway?: true;
} | {
	type: "go_errand";
	errand: ErrandType;
	aim?: OutingAim;
}
 | {
	type: "go_out_menu";
} | {
	type: "who_goes_menu";
	errand: TownErrand;
} | {
	type: "engage_patron";
}
 | {
	type: "table_join";
} | {
	type: "table_leave";
} | {
	type: "table_call_her";
} | {
	type: "errand_return_now";
} | {
	type: "buy_outfit";
	outfitId: string;
} | {
	type: "go_shopping";
} | {
	type: "try_outfit";
	outfitId: string;
} | {
	type: "buy_current_outfit";
} | {
	type: "leave_shop";
} | {
	type: "resolve_remark";
	remarkId: string;
} | {
	type: "carry_to_bed";
	characterId?: CharacterId;
} | {
	type: "leave_her_there";
	characterId?: CharacterId;
} | {
	type: "rouse_her";
	characterId?: CharacterId;
} | {
	type: "outreach_bill";
} | {
	type: "outreach_hail";
}
 | {
	type: "work_in_tavern";
	minutes?: number;
	until?: "needed";
}
 | {
	type: "staff_recruit";
	pick: { id: string; role: "child" | "sibling" | "childhood_friend" | "employee" };
} | {
	type: "staff_duty";
	member: CharacterId;
	duty: "auto" | "floor" | "clean" | "cook";
} | {
	type: "set_free_will";
	group: FreeWillGroup;
	on: boolean;
} | {
	type: "pick_her_look";
	of: CharacterId;
	personId: string;
	lookId: string | null;
} | {
	type: "buy_room_upgrade";
} | {
	type: "clean_back_room";
}
 | {
	type: "stop_chore";
} | {
	type: "buy_quality_upgrade";
	upgradeId: string;
} | {
	type: "buy_bathhouse";
} | {
	type: "buy_room2_upgrade";
} | {
	type: "after_party";
} | {
	type: "lock_doors";
} | {
	type: "have_elena_bathe";
} | {
	type: "join_bath";
} | {
	type: "set_room_listing";
	listing: RoomListing;
}
 | {
	type: "house_screen_set";
	draft?: HousePlan;
	price?: HousePrice;
} | {
	type: "house_talk";
} | {
	type: "throw_out_patron";
	customerId: string;
} | {
	type: "end_his_stay";
	room: 1 | 2;
} | {
	type: "errand_interrupt_continue";
} | {
	type: "take_nap";
}
 | {
	type: "go_to_bed_early";
	underway?: true;
} | {
	type: "wake_her";
	characterId?: CharacterId;
} | {
	type: "study_magic";
} | {
	type: "practice_magic";
}
 | {
	type: "stop_magic_sitting";
} | {
	type: "assay_purses";
} | {
	type: "cast_modify_attribute";
	targetId: string;
	attribute: keyof CharacterAttributes;
	direction: ModifyAttributeDirection;
	effort: ModifyEffortLevel;
	focus: ModifyFocusLevel;
} | {
	type: "cast_sway";
	targetId: string;
	subjectKind: "affinity" | "disposition";
	subject: string;
	direction: ModifyAffinityDirection;
	effort: ModifyEffortLevel;
	focus: ModifyFocusLevel;
} | {
	type: "cast_kindle_quell";
	direction: "kindle" | "quell";
	effort: ModifyEffortLevel;
	characterId?: CharacterId;
} | {
	type: "cast_heartsight";
	characterId?: CharacterId;
}
 | {
	type: "cheat";
	cheat: Cheat;
}
 | {
	type: "brew_potion";
	ingredients: string[];
	batch?: number;
} | {
	type: "experiment";
} | {
	type: "return_to_bench";
} | {
	type: "step_away_from_bench";
} | {
	type: "abandon_bench_work";
} | {
	type: "buy_storage";
	upgradeId: StorageUpgradeId;
} | {
	type: "open_barter";
	targetId: string;
}
 | {
	type: "source_option";
	key: string;
	minutes: number;
} | {
	type: "verb";
	verb: VerbId;
	target?: PersonRef;
	mode?: VerbMode;
	about?: VerbAbout;
} | {
	type: "close_barter";
} | {
	type: "barter_deal";
	targetId: string;
	deal: Deal;
} | {
	type: "use_potion";
	cupId: string;
	route: "drink" | "offer" | "slip";
	targetId: string;
} | {
	type: "list_for_sale";
	good: TradeGood;
	count: number;
} | {
	type: "throw_out";
	good: TradeGood;
	count: number;
} | {
	type: "set_trade_row";
	row: TradeRow;
	mode?: RowMode;
	asking?: Asking;
} | {
	type: "mark_not_for_sale";
	good: TradeGood;
	kept: boolean;
} | {
	type: "set_trade_offers";
	on?: boolean;
	herBelow?: number;
} | {
	type: "answer_trade_offer";
	customerId: string;
	sell: boolean;
} | {
	type: "paint_sign";
	goods: SignGood[];
} | {
	type: "scrape_hides";
} | {
	type: "work_leather";
} | {
	type: "hire_crier";
} | {
	type: "set_world";
	preset: string;
} | {
	type: "set_world_dial";
	id: string;
	value: number;
} | {
	type: "her_cry";
} | {
	type: "her_stall";
} | {
	type: "outreach_crier";
} | {
	type: "market_stall";
} | {
	type: "her_hail";
} | {
	type: "fix_wife_up";
	characterId?: CharacterId;
} | {
	type: "go_upstairs";
	room?: "upstairs_hall" | "upstairs_room_2";
} | {
	type: "go_to_back_room";
} | {
	type: "go_to_bedroom";
} | {
	type: "go_to_kitchen";
} | {
	type: "knock_on_door";
	room?: LocationId;
} | {
	type: "enter_bathhouse";
} | {
	type: "enter_bathroom";
} | {
	type: "relax_in_bath";
} | {
	type: "use_privy";
} | {
	type: "eat_a_bite";
} | {
	type: "stop_trip";
} | {
	type: "stop_soak";
} | {
	type: "return_to_taproom";
} | {
	type: "peek_inside";
	room?: LocationId;
} | {
	type: "open_the_door";
	room?: LocationId;
} | {
	type: "set_demeanor";
	demeanor: AskTone;
} | {
	type: "set_dare_reason";
	dareReason: DareReason | undefined;
}
 | {
	type: "family_visit";
};
export type VisibleLook = Partial<Record<LookSlotId, string>>;
export interface ModLook {
	/** Their base appearance tags. Not a picture's prompt: a scene trims it, and
	 *  an act's picture may use a body-type one; the prompt sent is what
	 *  `onImageRequest` sees. */
	readonly imageBase: string;
	/** Negative tags on every picture of her. */
	readonly imageNegative?: string;
	/** Her own checkpoint, when she has one. */
	readonly imageCheckpoint?: string;
	/** Changes whenever the three above do: what every render records as
	 *  `look`. None for a man patron, whose face has no look of its own. */
	readonly fingerprint?: string;
	/** What anyone can see of them, slot by slot (hair, eyes, build, ...),
	 *  from the same look as `imageBase`. A look rule changes `imageBase`
	 *  only; these slots are the look's own. */
	readonly look: Readonly<VisibleLook>;
	/** As drawn. */
	readonly sex: "f" | "m";
	/** Their age, when the game knows it. */
	readonly age?: number;
}
/** What a mod may change in one of the game's acts. */
export interface ActTune {
	/** What the act is called on its button. */
	name?: string;
	/** Its tooltip. */
	description?: string;
	/** What the scene says when it moves to this act, and while it goes on.
	 *  `{place}` is where his hand is, as in the game's own lines. */
	narration?: {
		start: string;
		ongoing: string;
	};
	/** The words of its pace choices (the mechanics stay the game's). */
	pace?: Partial<Record<PaceKey, {
		label: string;
		description: string;
	}>>;
	/** How fast it builds, for him and for her: half to double the game's. */
	pleasureRate?: {
		actor?: number;
		elena?: number;
	};
	/** How much of it reaches her, 0..1: half to double the game's. */
	stimulation?: number;
	/** How long it runs, in minutes: half to double the game's each. */
	duration?: {
		min?: number;
		max?: number;
	};
}
export type PaceKey = "keep_going" | "go_faster" | "go_slower";
/** The tavern's names in town an event reports, each 0 to 100. */
export type ReputationField = {
	[K in keyof TavernReputation]-?: NonNullable<TavernReputation[K]> extends number ? K : never;
}[keyof TavernReputation];
export interface ModClock {
	day: number;
	slot: number;
}
/** One wall in her answer: what it is, the points it took, the reason that wrote it. */
export interface ModWall {
	label: string;
	points: number;
	reason?: string;
}
export type ModEvent = 
/** Someone was asked something and answered: who answered, who asked, through which gate, and how.
 *  `walls`: what weighed against her yes as walls (a promise, the room, soreness, a mod's reason), most first;
 *  `inTheWay`, on a no: the one that, lifted, would have cleared the bar. For reading why: the labels are
 *  plain words and may change; `reason` is the id of the reason that wrote one. */
{
	type: "answer";
	who: PersonRef;
	asker: PersonRef | null;
	gate: string;
	outcome: AcceptanceOutcome;
	score: number;
	threshold: number;
	walls: ModWall[];
	inTheWay?: "resentment" | "standard" | "the_room";
}
/** A line was written to the log. `seen` is false for a line the player was not in the room for.
 *  The moment it was written in, as it was then (a mod keeping a line's moment reads it here, not
 *  later): `herRoom` and `hisRoom`, where she and he were; `outfit`, what she had on; `scenes`, the
 *  scenes going on, as the `scene` events name them. */
 | ({
	type: "line";
	text: string;
	slot: number;
	seen: boolean;
	tone?: string;
	category?: string;
} & ModLineMoment)
/** A scene began, moved to another act, or ended: whose it is (`who`) and with whom (`with`). */
 | {
	type: "scene";
	change: "start" | "act" | "end";
	who: PersonRef;
	with: PersonRef;
	act: string;
}
/** The part of the day changed (prep, service, last call, closed, bedroom). */
 | {
	type: "phase";
	from: GamePhase;
	to: GamePhase;
}
/** A new day began. */
 | {
	type: "day";
	day: number;
}
/** The clock moved: one action can pass many minutes. */
 | {
	type: "time";
	from: ModClock;
	to: ModClock;
	minutes: number;
}
/** One of the tavern's names in town moved (0 to 100): `service`, `notoriety`, `renown`, `shelfWord`, `tradeWord`, `richWord`. */
 | {
	type: "reputation";
	field: ReputationField;
	from: number;
	to: number;
}
/** A woman came into the house or left it: one of her circle visiting, or going home. */
 | {
	type: "character";
	change: "arrived" | "left";
	who: PersonRef;
}
/** One of a woman's people came to the house or went home (one who is a
 *  character comes and goes on `character` too): `of`, the
 *  woman whose people they are; `kin`, the bare word (`sister`, `mother`,
 *  `kin` when nothing names it); `label`, the words the screen shows (`her sister`). */
 | {
	type: "visit";
	change: "arrived" | "left";
	who: PersonRef;
	of: PersonRef;
	kin: string;
	label: string;
}
/** An event a module declared (`api.declareEvent`), by its full name
 *  (`<module>.<name>`): its fields are the module's to document. */
 | DeclaredModEvent;
/** The moment a log line was written in, as its action left it: where she
 *  (`herRoom`) and he (`hisRoom`) were, what she had on (`outfit`), and the
 *  scenes going on, as the `scene` events name them. */
export interface ModLineMoment {
	herRoom: LocationId;
	hisRoom: LocationId;
	outfit: string;
	scenes: Array<{
		who: PersonRef;
		with: PersonRef;
		act: string;
	}>;
}
/** An event a module declared: `type` is `<module>.<name>`. */
export interface DeclaredModEvent {
	type: `${string}.${string}`;
	[field: string]: unknown;
}
export type ModEventType = ModEvent["type"];
/** The event of one type, or any of them for `'*'`. */
export type ModEventOf<T extends ModEventType | "*"> = T extends ModEventType ? Extract<ModEvent, {
	type: T;
}> : ModEvent;
export type FaceValue = "shy" | "low" | "unwilling" | "reluctant" | "distressed" | "flushed";
export type ImageKeyKind = "scene" | "look" | "task";
export type ImageAftermath = "facial" | "messy";
export type ImageRoom = "taproom" | "back_room" | "upstairs_hall" | "bedroom" | "bathhouse" | "outdoors";
export interface ImageKeySpec {
	character: string;
	characterId?: string;
	kind: ImageKeyKind;
	scene?: string;
	task?: string;
	lookFocus?: string;
	lookReaction?: string;
	outfit: string;
	wear?: string;
	room: ImageRoom;
	face?: FaceValue;
	drunk?: true;
	exposure?: string;
	aftermath?: ImageAftermath;
	variant: number;
	groupBoys?: number;
	groupSlots?: string;
	abed?: true;
	cast?: string;
	modStates?: readonly ModStateValue[];
	modPicture?: ModPictureKey;
}
export interface ModPictureKey {
	readonly tag: string;
	readonly name: string;
}
export interface ModStateValue {
	readonly tag: string;
	readonly value: string;
}
export type DrawnEdge = Exclude<Edge, "off">;
export interface TakeFacts {
	who: string;
	kind: ImageKeySpec["kind"];
	act: string;
	outfit: string;
	garments?: Record<string, DrawnEdge[]>;
	exposure?: string;
	face?: string;
	drunk?: true;
	room: string;
	inBed?: true;
	men?: number;
	aftermath?: string;
	variant: number;
	line?: number;
	modStates?: Record<string, string>;
}
/** One man in the picture: as the game names him (`PersonRef`: the player,
 *  a patron by name, which a regular keeps from night to night), and, for a
 *  customer, his id tonight. */
export type CastMan = PersonRef & {
	customerId?: string;
};
/** Who a picture is of, as `onPictureCast` is told. */
export interface ModPictureCast {
	/** The woman it is of. */
	her: {
		kind: "character";
		id: CharacterId;
	};
	/** The man with her: the player in a scene of his own, the man in her moment with one. */
	him?: CastMan;
	/** The other men in it (those who joined), in the order they came. */
	men: CastMan[];
	/** The game, a frozen copy: for the mod's own part of the save (`api.saved.of`). */
	state: GameState;
}
/** What a hook answers: letters, digits, `.`, `_`, `-`, up to 32; nothing for no say. */
export type PictureCastAnswer = string | null | undefined | void;
/** The image server's own workflows, or one the player installed there by
 *  id (`<id>.json` in its workflows folder; GET /api/workflows lists them). */
export type ImageWorkflow = "z-image" | "illustrious" | (string & {});
/** What a picture is drawn for (read only): the scene on screen (`scene`),
 *  the player's redraw of it (`redraw`), another version he asked for with +
 *  (`more`), one drawn ahead of play (`ahead`), a
 *  patron's portrait (`portrait`), the wife builder's preview (`builder`), a
 *  batch from the image studio (`studio`), a mod's own picture (`mod`,
 *  `api.addPicture`). */
export type ImageJob = "scene" | "redraw" | "more" | "ahead" | "portrait" | "builder" | "studio" | "mod";
/** A picture about to be made, as a filter sees it. The read-only fields
 *  (`imageKey`, `job`, `scene`, `family`) say what it is; every other may be
 *  changed, and a field left unset is the backend's default. */
export interface ModImageRequest {
	/** The picture's key: what it shows, and where it is kept. */
	readonly imageKey: string;
	/** What the picture is drawn for (read only). */
	readonly job: ImageJob;
	/** What the picture shows, as data, when the game knows it (read only): who,
	 *  the act or task, the outfit, each garment's displaced edges, exposure,
	 *  face, drunk, room, in bed, how many men, the aftermath. A filter can
	 *  build its prompt from it rather than patch the game's text. */
	readonly scene?: Readonly<TakeFacts>;
	/** The kind of picture (read only), for a rule over many acts at once:
	 *  for an act, its family (`vaginal`, `oral_give`, `manual_give`, `tease`…);
	 *  `look:<focus>` for a look, `task:<task>` for a task. */
	readonly family?: string;
	/** Who is in a scene's picture (read only), as `onPictureCast` is told:
	 *  `him` the man with her (`{ kind: 'player' }` in a scene of his own, the
	 *  patron in her moment with one), `men` the others who joined. A filter
	 *  can tell the husband's picture from a patron's, which `scene.act` does
	 *  not. */
	readonly cast?: Readonly<Pick<ModPictureCast, "him" | "men">>;
	/** The prompt in its labelled groups, in order, when the game built it
	 *  that way (`Quality`, `Subject`, `Gender`, `Scene`, `Group`, `Gaze`,
	 *  `Outfit`, `Exposure`, `Mood`, `Room`…). Hand back `parts` to change one
	 *  group and the prompt is rebuilt from them; a `prompt` handed back in
	 *  the same change wins over its parts. */
	parts?: ReadonlyArray<ModPromptPart>;
	prompt: string;
	negativePrompt: string;
	width?: number;
	height?: number;
	steps?: number;
	cfg?: number;
	loraStrength?: number;
	/** A checkpoint file under ComfyUI's models/checkpoints, e.g. `sdxl/my.safetensors`. */
	checkpoint?: string;
	workflow?: ImageWorkflow;
	/** The draw's seed, 0 to 4294967295: the same seed, prompt and settings
	 *  draw the same picture, apart from small differences in the first picture
	 *  after ComfyUI starts. Unset, each draw rolls its own. Used only when the
	 *  picture is drawn; one already made is kept. */
	seed?: number;
}
/** One labelled group of a picture's prompt: its tags, comma-separated. */
export interface ModPromptPart {
	readonly label: string;
	readonly tags: string;
}
/** What a filter hands back: the parts to change, or nothing. */
export type ModImageChange = Partial<Omit<ModImageRequest, "imageKey" | "job" | "scene" | "family" | "cast">> | void | undefined;
/** How a filter says its pictures differ from the ones it drew before. */
export interface ImageFilterOptions {
	/** Change it when the filter changes what it draws: a picture drawn under
	 *  another version (or with no filter) is drawn again where a renderer is up.
	 *  Letters, digits, `.`, `_`, `-`; up to 32. */
	version?: string;
	/** How long the picture waits for this filter's answer, in seconds, 1 to
	 *  300: a language model on the player's own machine can take a minute.
	 *  Unset, 15. */
	waitSeconds?: number;
	/** Run before or after the named mods' filters (a later filter's change
	 *  wins a field both set). Unset: load order. */
	before?: readonly string[];
	after?: readonly string[];
}
/** What a `beforeAction` hook is told: the game as it stands (a frozen
 *  copy) and who the action is about (any woman of the house, not only the
 *  main one; null when it is about no one). */
export interface BeforeActionCtx {
	readonly state: GameState;
	readonly who: PersonRef | null;
}
/** Nothing to let the action run as it is; an action to run that one
 *  instead; `{ refuse }` to stop it, the reason shown to the player. */
export type BeforeActionAnswer = PlayerAction | {
	refuse: string;
} | void | undefined;
/** Where a hook runs among the others: mods load in order, and a hook may ask
 *  to run before or after the named mods' hooks. */
export interface BeforeActionOrder {
	before?: readonly string[];
	after?: readonly string[];
}
/** What `onDelta` can scale. */
export type DeltaField = "mood" | "arousal" | "energy" | "trust" | "tabooWarming" | "annoyance" | "service" | "notoriety" | "renown";
/** One number the click changed: whose (a woman's id, or `'tavern'`), which, from and to. */
export interface ModDelta {
	readonly who: CharacterId | "tavern";
	readonly field: DeltaField;
	readonly from: number;
	readonly to: number;
}
/** Factors by field (`trust`) or by woman and field (`wife.trust`), 0..2. */
export type DeltaFactors = Partial<Record<string, number>>;
/** The minute a mod hears. */
export interface ModTick {
	/** The game's minute count, as `state.slot`. */
	readonly slot: number;
	readonly day: number;
	/** Minutes since midnight. */
	readonly timeOfDay: number;
	/** Only the clock and her own minute ran (the clothier's walk and try-on). */
	readonly skipped: boolean;
}
/** What a tick hook may hand back: an outcome for this minute, or nothing. */
export type TickAnswer = (Partial<EventOutcome> & {
	startSituation?: string;
}) | void | null | undefined;
declare const MOD_CHOICE_PASS: {
	readonly "alert:important_notice": "dismiss";
	readonly "alert:opportunistic_entry": "continue";
	readonly "alert:patron_escalation": "dismiss";
	readonly "alert:patron_escalation_away": "dismiss";
	readonly "alert:elena_climax": "continue";
	readonly "alert:grimoire_found": "later";
	readonly "alert:outing_briefing": "done";
	readonly "alert:quiet_ask": "dismiss";
	readonly patron_brag: "ignore";
};
/** The events a mod may add a choice to. */
export type ModChoiceEvent = keyof typeof MOD_CHOICE_PASS;
/** What an `onLoad` hook is given. */
export interface ModLoad {
	/** The save, a copy: change it and return it (or change it in place). */
	state: GameState;
	/** Whether this mod was on when the save was made. */
	madeWithIt: boolean;
	/** This mod's version then, when it gave one. */
	madeWithVersion?: string;
}
/** Her look as a rule is given it. */
export interface ModLookWords {
	/** Her archetype's id, name and shortname: which woman's look this is. */
	readonly archetypeId: string;
	readonly name: string;
	readonly shortname: string;
	readonly imageBase: string;
	readonly imageNegative?: string;
}
/** What a rule changes: new words for either, or nothing. */
export type LookRuleAnswer = {
	imageBase?: string;
	imageNegative?: string;
} | void | null | undefined;
/** What the lookup is asked for. */
export interface ModPictureLookup {
	readonly imageKey: string;
	readonly job: ImageJob;
}
/** Another key to serve, a picture to show, or nothing. */
export type PictureLookupAnswer = {
	key: string;
} | {
	url: string;
} | null | undefined | void;
/** What `api.drawPicture` is given. */
export interface ModDraw {
	prompt: string;
	negativePrompt?: string;
	width?: number;
	height?: number;
	steps?: number;
	cfg?: number;
	seed?: number;
	checkpoint?: string;
	workflow?: ImageWorkflow;
	/** Kept under this name (1 to 8 of a-z and 0-9); without one, under a name made from the words. */
	key?: string;
	/** Draw again even when one is kept under the key. */
	fresh?: boolean;
	/** Let other mods' image filters change it (`onImageRequest`). Off: drawn from your words as written. */
	filters?: boolean;
}
export interface ModDrawn {
	url: string;
	/** The picture's key: `onPictureLookup` may answer `{ key }` with it, and `showPicture({ key })` shows it. */
	key: string;
}
export interface ModDrawing {
	/** The picture, or null when it was refused, cancelled, or not drawn. */
	done: Promise<ModDrawn | null>;
	cancel(): void;
}
/** How long a shown picture stays: until the game would show another (`next`), or until the scene up now ends (`scene-end`). */
export type ShownUntil = "next" | "scene-end";
export type TalkNeeds = "job" | "home" | "us";
/** What `use('wayward.dares')` gives a mod: what it adds is its own, checked
 *  and refused the same as the game's dares. */
export interface DaresApi {
	/** A dare the player can push her to (`ModDare`): on the "Push her
	 *  further" menu in its group, answered through her gate like the game's.
	 *  Checked when added; refused, with why, under the mod. */
	add(dare: ModDare): void;
	/** Swap one whole dare another module added (the game's included) for
	 *  yours, which keeps its id; the rules of `replaceContent`. */
	replace(id: string, dare: ModDare): void;
	/** A family of dares folded into one menu entry (`ModDare.family`). */
	addFamily(family: ModDareFamily): void;
	/** A dare's lines built the game's way: her lover's whole line, and the act
	 *  a woman who is not his lover does after her own answer. */
	text(lines: DareLines): DareOutcomeText;
}
export type DareAsk = "company" | "words" | "show" | "touch" | "sex" | "alone" | "herself" | "him";
export type DareTier = "social" | "flirty" | "spicy" | "sexual" | "edge";
export type DareGroup = "with_you" | "with_herself" | "with_someone";
export type DareFamilyId = string;
export interface DareOutcomeText {
	eager: string;
	reluctant: string;
	refuse: string;
	angry: string;
	act: {
		eager: string;
		reluctant: string;
	};
	lead?: string;
	alone?: DareOutcomeText;
	topBare?: DareOutcomeText;
}
export type DareConsequence = (state: GameState, target?: Customer) => GameState;
export interface DareDefinition {
	id: string;
	tier: DareTier;
	group: DareGroup;
	family?: DareFamilyId;
	ask?: Exclude<DareAsk, "herself" | "him">;
	needs?: TalkNeeds;
	hidden?: boolean;
	label: string;
	description: string;
	phases: GamePhase[];
	acceptanceCategory: AcceptanceCategory;
	gateCategoryOf?: (state: GameState) => AcceptanceCategory | undefined;
	extraDifficulty?: number;
	pushBonus: number;
	trustRequired?: number;
	visibility: "private" | "semi_public" | "public";
	actOffTheFloor?: true;
	latentBoosts?: Partial<Record<LatentTrait, number>>;
	revealsOnEager?: LatentTrait;
	revealsOnRefuse?: LatentTrait;
	text: DareOutcomeText;
	requiresPatron?: boolean;
	targetOk?: (state: GameState, customer: Customer) => boolean;
	requiresBackRoomParty?: boolean;
	requiresDiscreetRenter?: boolean;
	requiresBolderOutfit?: boolean;
	requires?: readonly Affordance[];
	requiresBared?: boolean;
	wearing?: readonly Garment$1[];
	bare?: readonly Garment$1[];
	thenScene?: {
		act: SexSceneType;
		place?: TouchPlace;
		finish?: AgreedFinish;
	};
	consequenceEager: DareConsequence;
	consequenceReluctant: DareConsequence;
	pretextId?: PretextId;
	reasons?: DareReason[];
}
export type ActTier = "talk" | "dress" | "affection" | "courting" | "kiss" | "words" | "touch" | "shown" | "intimate_touch" | "topless" | "manual" | "oral" | "sex" | "nude";
/** How far an act goes on each line, 0 for not at all. */
export interface ActAxes {
	/** How much of her is seen: 1 a glimpse, 2 half bare, 3 bare. */
	shown: number;
	/** His hands on her: 1 over her clothes, 2 her bare breast or under her skirt, 3 between her legs. */
	touched: number;
	/** Her hands on him: 1 he shows himself to her, 2 her hand on him. */
	handled: number;
	/** Mouths: 1 a peck, 2 a real kiss, 3 a mouth on the other's sex. */
	mouth: number;
	/** In her: 1 his fingers, 2 him. */
	inside: number;
}
export type NeedFills = Partial<Record<NeedId, number>>;
export type Seen = "private" | "semi_public" | "public";
export type DutyRef = "floor" | "stock" | "open" | "close" | "clean" | "collect" | `promise:${string}`;
export type CoreCondition = {
	kind: "at";
	place: LocationId;
} | {
	kind: "alone_with";
	who: PersonRef;
} | {
	kind: "closeness";
	who: PersonRef;
	rung: number;
}
 | {
	kind: "stock";
	share: number;
} | {
	kind: "coin";
	amount: number;
}
 | {
	kind: "man_near_her";
	her: CharacterId;
	leave?: boolean;
}
 | {
	kind: "apart";
	her: CharacterId;
};
export interface ModCondition {
	kind: `${string}.${string}`;
	[arg: string]: unknown;
}
export type Condition = CoreCondition | ModCondition;
export interface OptionFacts {
	minutes: number;
	coin?: number;
	energy?: number;
	fills?: {
		actor?: NeedFills;
		target?: NeedFills;
	};
	gate?: AcceptanceCategory;
	toward?: PersonRef;
	answerer?: PersonRef;
	closer?: number;
	tastes?: readonly ActAffinityTag[];
	tone?: number;
	seen?: Seen;
	with?: readonly PersonRef[];
	involves?: PersonRef;
	affects?: ReadonlyArray<{
		who: PersonRef;
		tone: number;
	}>;
	duty?: DutyRef;
	house?: {
		stock?: number;
		clean?: number;
		open?: boolean;
	};
	ease?: number;
	idle?: true;
	place?: LocationId;
	requires?: readonly Condition[];
	effects?: readonly Condition[];
	onNo?: Partial<OptionFacts>;
	instead?: true;
	leadsTo?: readonly OptionFacts[];
	key?: string;
	kind?: string;
	steps?: number;
	eases?: Partial<Record<MotiveId, number>>;
	ask?: true;
	urgency?: number;
	deceives?: number;
	sanctioned?: true;
	agreed?: true;
	hazard?: {
		from: number;
		motive: MotiveId;
	};
	at?: number;
}
export interface MindOption {
	key: string;
	facts?: OptionFacts;
}
export interface ConditionKind {
	holds(state: GameState, actor: PersonRef, c: Condition): boolean;
	meets(effect: Condition, need: Condition): boolean;
}
/** Who asks a module's API: the mod calling, as the registry knows it. */
export interface ModCaller {
	readonly id: string;
	/** Refused: listed in the caller's warnings and the console. */
	refuse(what: string, id: string | undefined, why: string): void;
	/** Refused because another module has it: a conflict, listed on both. */
	lostTo(other: string, what: string): void;
	/** The caller may name `id` (its own prefix, or a feature it replaces). */
	owns(what: string, id: string): boolean;
	/** A module's name, for a refusal's words. */
	nameOf(id: string): string;
}
/** A module's list as its owner reads it, and as its API offers it. */
export interface ModList<E extends {
	id: string;
}> {
	readonly name: string;
	/** Add `entry` for `caller` (its id under the caller's): refused, and said why, otherwise. */
	add(caller: ModCaller, entry: E): boolean;
	/** Take one of the module's own entries out for `caller`, with `entry` in its place or nothing:
	 *  the first to take one out keeps it, on or off. */
	replace(caller: ModCaller, own: string, entry: E | null): boolean;
	/** The entries of modules that are on, in the order they were added. */
	live(): Array<{
		owner: string;
		entry: E;
	}>;
	/** An entry whose module is on, by id. */
	byId(id: string): {
		owner: string;
		entry: E;
	} | undefined;
	/** One of the module's own entries is out: a module that is on took it. */
	out(own: string): boolean;
	/** Run a module's function on a frozen copy, counting a throw against it:
	 *  its answer, or `failed`. */
	call<R>(owner: string, fn: () => R): R | "failed";
}
export interface ModListing {
	id: string;
	name: string;
	description?: string;
	author?: string;
	version?: string;
	builtIn: boolean;
	/** The game cannot run without it: no switch (`WaywardMod.required`). */
	required: boolean;
	on: boolean;
	reasons: Array<{
		id: string;
		name: string;
	}>;
	acts: Array<{
		id: string;
		name: string;
	}>;
	bodyRules: Array<{
		id: string;
		name: string;
	}>;
	verbs: Array<{
		id: string;
		name: string;
	}>;
	/** Its gates (kinds of yes), named by their words. */
	gates: Array<{
		id: string;
		name: string;
	}>;
	/** What its content adds, by section, with how many entries. */
	content: Array<{
		section: string;
		count: number;
	}>;
	/** Its dares and dare families (`addDare`, `addDareFamily`). */
	dares: Array<{
		id: string;
		name: string;
	}>;
	dareFamilies: Array<{
		id: string;
		name: string;
	}>;
	/** Other modules' entries it replaces, and whose (`of`, a module's name). */
	replaces: Array<{
		section: string;
		id: string;
		of: string;
		terms?: string[];
	}>;
	/** The modules it needs (`WaywardMod.requires`). */
	requires: string[];
	/** What it listens to or changes (`hooksOf`): a mod of hooks only is not inert. */
	hooks: string[];
	/** Its panels, by title. */
	panels: string[];
	/** Its buttons, by label and slot (`api.addButton`). */
	buttons: string[];
	/** Its outfits, by name (`api.addOutfit`). */
	outfits: string[];
	/** Its currents of her nature (`addLatent`). */
	currents: string[];
	/** The women it offers at a new game (`addArchetype`), by id. */
	women: string[];
	/** Its states that change her pictures (`addPictureState`), by name. */
	pictureStates: string[];
	/** Its pictures (`addPicture`), by id. */
	pictures: string[];
	/** What it added to other modules' lists, and their own it takes out, by the list's name. */
	lists: Array<{
		label: string;
		names: string[];
	}>;
	/** Its pages (`api.addPage`), for an "Open" button in its details. */
	pages: Array<{
		id: string;
		title: string;
	}>;
	/** The game's acts it tunes, and which fields (`api.tuneAct`). */
	tunes: Array<{
		act: string;
		fields: string[];
	}>;
	/** The condition kinds it adds for plans. */
	conditions: string[];
	/** Its option sources; one that threw `MAX_SOURCE_ERRORS` times is off for the session. */
	sources: Array<{
		id: string;
		failure?: {
			count: number;
			message: string;
			stopped: boolean;
		};
	}>;
	error?: string;
	/** Its hooks threw; at `MAX_HOOK_ERRORS` they stopped for the session. */
	hookError?: {
		count: number;
		message: string;
		stopped: boolean;
	};
	/** What it asked to add and was refused. */
	warnings: string[];
	/** The modules it clashed with over one thing (ZendSend's #47): `kept`
	 *  when this one loaded first and has it; otherwise its ask was refused
	 *  (and is in `warnings`). */
	conflicts: Array<{
		with: string;
		withId: string;
		what: string;
		kept: boolean;
	}>;
	/** The modules and features it stands in for (`WaywardMod.replaces`): off while it is on. */
	replacesModules: Array<{
		id: string;
		name: string;
	}>;
	/** The mod standing in for this one now: it is off while that one is on. */
	replacedBy?: {
		id: string;
		name: string;
	};
	/** The mod this is a feature of (`api.feature`). */
	partOf?: {
		id: string;
		name: string;
	};
	/** The game's buttons it takes off the player's menus (`api.shelve`). */
	shelves: string[];
}
export interface ModStorage {
	get(key: string): unknown;
	set(key: string, value: unknown): void;
	remove(key: string): void;
	keys(): string[];
}
export interface ModSaved {
	/** What this module last kept in the game on screen, a copy; nothing at first. */
	get(): unknown;
	/** What this module kept in `state`, a copy: inside a `run`, a reason or a
	 *  check, read the state you are given this way (it is the step's, and a
	 *  sim's). */
	of(state: GameState): unknown;
	/** Keep `value` (data only: no functions) in the game on screen: saved
	 *  with it, undone with the step it was made in. `undefined` clears it.
	 *  Not inside the game's step: there a `run` returns `{ saved: value }`. */
	set(value: unknown): void;
	/** What this module keeps is at version `n` (a whole number, 1 and up). A
	 *  save that kept it under an older one reads through `migrate(old, from)`
	 *  (`get` and `of` hand back what it returns); the save holds the new shape
	 *  once your mod next keeps it. Kept before any version: 1. Call it once,
	 *  in setup. */
	version(n: number, migrate: (old: unknown, from: number) => unknown): void;
}
/** Where a panel shows: the foot of the actions column (unset), under her
 *  picture, or above the story as one line that opens on a click. */
export type ModPanelSlot = "actions" | "portrait" | "story-top";
export interface ModPanel {
	/** Unique within the mod. */
	id: string;
	/** The section's label. */
	title: string;
	/** Where it shows (`ModPanelSlot`); unset, the actions column. */
	slot?: ModPanelSlot;
	/** Fill `el` once, when the box first shows. May return a function the
	 *  game calls when the box goes away. */
	render(el: HTMLElement): void | (() => void);
	/** Called after each change to the game while the box shows, to refresh
	 *  what it says. Read small parts with `wayward.get`. */
	update?(el: HTMLElement): void;
}
/** Where a button shows: her card (the one a click on her opens, after its
 *  choices, before Back), the sex scene's choices (after the game's own), a
 *  row under her picture, the pause menu (under the game's entries), or
 * *  beside a line of the log (`line`). */
export type ModButtonSlot = "her-card" | "scene-menu" | "picture" | "pause-menu" | "line";
/** The log line a `line` button is beside: its words, its time (`slot`),
 *  whether the player saw it, and the moment it was written in
 *  (`ModLineMoment`), which a line from a save, or one written while no
 *  mod wanted lines, has not. */
export type ModLogLine = {
	text: string;
	slot: number;
	seen: boolean;
	tone?: string;
	category?: string;
} & Partial<ModLineMoment>;
export interface ModButton {
	/** Unique within the mod. */
	id: string;
	/** The button's words: plain text. */
	label: string;
	/** Where it shows (`ModButtonSlot`). */
	slot: ModButtonSlot;
	/** What a click does. Change the game through `wayward.apply` or
	 *  `wayward.edit`. A `line` button is told its line. */
	onClick(line?: ModLogLine): void;
	/** Whether it shows now; unset, always while the mod is on. A `line`
	 *  button is asked for one line at a time, when the player points at it:
	 *  keep it quick. */
	shown?(state: GameState, line?: ModLogLine): boolean;
}
/** The rolls a mod may tune, and what each is told beside the chance. */
export interface TunedRolls {
	/** A cup slipped to her: the chance she feels it for what it was. */
	doseNoticeChance: {
		targetId: string;
		cup: unknown;
	};
	/** Each minute, each man in the house: the chance he starts something with her. */
	nightEventRoll: {
		customerId: string;
		drinking: boolean;
	};
}
export type RollName = keyof TunedRolls;
/** Where a menu was opened: its name, the woman it is about (if one), the
 *  room, and, for a menu that is an event's card, that event. */
export interface ModMenuCtx {
	readonly menu: string;
	readonly her: PersonRef | null;
	readonly room: LocationId | null;
	readonly event?: PendingEvent;
	/** On the scene's menu (`wayward.scene`): the act going on, and the two
	 *  in it, `actor` (who does it) and `partner` (with whom). */
	readonly scene?: {
		readonly act: string;
		readonly actor: PersonRef;
		readonly partner: PersonRef;
		/** In a man's scene with her (`wayward.patron_scene`): his id among `state.customers`. */
		readonly patronId?: string;
		/** In a man's scene with her: how far it has gone (`chatting` … `sex`). */
		readonly stage?: string;
	};
}
/** Her answer to an option with a `gate`: yes, or no. */
export type ModMenuAnswer = "yes" | "no";
/** An option of a mod's own on one of the game's menus (`api.addOption`). */
export interface ModMenuOption {
	/** `<your mod id>.<name>`. */
	id: string;
	/** The option's words: plain text, 1 to 60 characters. */
	label: string;
	/** The line under it. */
	description?: string;
	/** Whether it is on the menu now; unset, always while your mod is on. */
	shown?(state: GameState, ctx: ModMenuCtx): boolean;
	/** Why it cannot be picked now (shown greyed, with the reason), or nothing. */
	available?(state: GameState, ctx: ModMenuCtx): string | null | undefined;
	/** Ask her first, through this gate (a core one, `kiss_real`, or yours
	 *  from `addGate`): `run` is told her answer. Left out, nothing is asked. */
	gate?: string;
	/** What the pick does: an outcome the game applies by its own rules. */
	run(state: GameState, ctx: ModMenuCtx, answer?: ModMenuAnswer): ModOutcome | null | undefined | void;
}
/** A change to an option already on a menu (`api.changeOption`): the
 *  game's own, or another mod's. Each part left out stays as it was. A
 *  menu's way out (Back, Stop, the answer that lets an event pass) only
 *  takes new words: it is never hidden, greyed or given another run. */
export interface ModMenuChange {
	/** New words for it: plain text, 1 to 60 characters. */
	label?: string;
	/** A new line under it. */
	description?: string;
	/** Whether it is on the menu now: false takes it off. */
	shown?(state: GameState, ctx: ModMenuCtx): boolean;
	/** Why it cannot be picked now (shown greyed, with the reason), or nothing. */
	available?(state: GameState, ctx: ModMenuCtx): string | null | undefined;
	/** With `run`: ask her first, through this gate; `run` is told her answer. */
	gate?: string;
	/** What picking it does instead: an outcome the game applies by its own
	 *  rules, in place of the option's own. */
	run?(state: GameState, ctx: ModMenuCtx, answer?: ModMenuAnswer): ModOutcome | null | undefined | void;
}
export type MemberRole = "mother" | "father" | "stepmother" | "stepfather" | "grandmother" | "grandfather" | "aunt" | "uncle" | "older_sibling" | "sibling" | "step_sibling" | "friend";
export interface Customs {
	base: number;
	inPublic: {
		couple: AcceptanceCategory;
		other: AcceptanceCategory;
	};
}
export interface WorldDial {
	id: string;
	label: string;
	ordinary: 0.5;
	low: string;
	high: string;
	steps?: readonly [
		string,
		string,
		string,
		string,
		string
	];
}
export interface WorldPreset {
	id: string;
	label: string;
	dials: Record<string, number>;
}
export type WorldTerm = readonly [
	source: `world:${string}`,
	span: number
];
export interface WorldShifts {
	intent: Partial<Record<PatronIntent, readonly WorldTerm[]>>;
	tacticStyle: Partial<Record<PatronTacticStyle, readonly WorldTerm[]>>;
	openness: readonly WorldTerm[];
}
export interface HouseholdMember {
	as: MemberRole;
	chance?: number;
	alive?: number;
	raisedHer?: boolean;
}
export interface HouseholdTemplate {
	members: HouseholdMember[];
}
export type FamilyVisitRelationClass = "parent" | "step_parent" | "grandparent" | "sibling" | "step_sibling" | "aunt_uncle" | "friend" | "other";
export type WarmthBand = "cold" | "warm" | "devoted";
export type StrictnessBand = "loose" | "easy" | "moderate" | "strict";
export type RegardBand = "poor" | "neutral" | "good";
export interface FamilyVisitCondition {
	relationClass?: FamilyVisitRelationClass[];
	sex?: ("f" | "m")[];
	past?: PastWithHer[];
	warmthBand?: WarmthBand[];
	strictnessBand?: StrictnessBand[];
	beliefAtLeast?: BeliefRung;
	regardBand?: RegardBand[];
	homeDistance?: HomeDistance[];
	playerPresent?: boolean;
}
export type FamilyVisitMagnitude = "small" | "medium" | "large";
export interface FamilyVisitChoiceDef {
	id: string;
	label: string;
	description: string;
	logText: string;
	moodDelta?: {
		sign: 1 | -1;
		magnitude: FamilyVisitMagnitude;
	};
	regardDelta?: {
		sign: 1 | -1;
		magnitude: FamilyVisitMagnitude;
	};
}
export interface FamilyVisitEventDef {
	id: string;
	when: FamilyVisitCondition;
	text: string;
	choices: FamilyVisitChoiceDef[];
	weight?: number;
}
export interface ContentModule {
	id: string;
	version: number;
	households?: Record<string, HouseholdTemplate>;
	householdStrictness?: Record<string, number>;
	friends?: Record<string, [
		min: number,
		max: number
	]>;
	siblings?: Record<string, [
		min: number,
		max: number
	]>;
	homeByAnswer?: Record<string, HomeDistance>;
	familyVisitEvents?: FamilyVisitEventDef[];
	customs?: Partial<Customs>;
	worldDials?: readonly WorldDial[];
	worldPresets?: readonly WorldPreset[];
	worldShifts?: Partial<WorldShifts>;
}
export type Yes = string | {
	said?: string;
	act: string;
	after?: string;
};
export type Lines = {
	eager: Yes;
	reluctant: Yes;
	refuse: string;
	angry: string;
	lead?: string;
};
declare function dareText(t: Lines & {
	alone?: Partial<Lines>;
	topBare?: Partial<Lines>;
}): DareOutcomeText;
export interface ContestResult {
	attackerWins: boolean;
	margin: number;
}
export type OutfitWear = "floor" | "sleep" | "bath";
export interface OutfitDefinition {
	id: string;
	name: string;
	description: string;
	price: number;
	wear?: Exclude<OutfitWear, "floor">;
	says?: "bedroom";
	synthetic?: true;
	imageTags: string;
	halves: {
		top: string;
		skirt: string;
	};
	garments: string[];
	negativeImageTags?: string;
	boldnessScore: number;
	bares?: VisualRung;
	cleavageEmphasis?: number;
}
export type Mood = "good" | "flat" | "low";
export type Kind = "women" | "kin" | "clothier" | "healer";
export type SmallTalkKey = `weather.${"fair" | "grey" | "wet" | "snow"}.${Mood}` | `house.${"easy" | "tight" | "short"}.${Mood}` | `outing.${Kind}.${Mood}` | `outing.${Kind}.her_${"nothing" | "whispers" | "talk"}` | `outing.${Kind}.him_${"debt" | "turned_out"}` | `market.${"bought" | "nothing"}.${Mood}` | "market.dress" | `family.${"warm" | "mixed" | "cold"}`;
export type AdvanceFamily = "words" | "kiss" | "hands" | "her_hand" | "sex" | "clothes";
export type DayTone = "good" | "even" | "low";
export type DayCrowd = "closed" | "none" | "few" | "steady" | "busy" | "rough";
export type DayTellingKey = `spill.${"one" | "many"}` | `tips.${"some" | "good"}` | `market.${"bought" | "nothing"}` | `outing.${"women" | "kin" | "clothier" | "healer"}` | `weather.${"fair" | "grey" | "wet" | "snow"}`;
declare const LINE_POOLS: readonly [
	"knock.atTheDoor",
	"knock.letInDay",
	"knock.letInNight",
	"knock.letInSecret",
	"bed.stayYes",
	"bed.justSleep",
	"bed.stayNo"
];
/** The pools given by register: `{ familial: [...], ... }`. */
export type RegisterPool = typeof LINE_POOLS[number];
/** The pools given as a plain list: her small talk, and her day told
 *  (`dayAnswer.*`, `dayTelling.*`). */
export type ListPool = `smallTalk.${SmallTalkKey}` | `dayAnswer.said.${DayCrowd}.${DayTone}` | `dayAnswer.saidGuest.${DayTone}` | `dayAnswer.opener.${DayTone}` | `dayTelling.${DayTellingKey}` | "dayTelling.frame";
export type HerAnswerPool = `herAnswer.${AdvanceFamily}.${"no" | "offended"}`;
declare const LINE_REGISTERS: readonly [
	"professional",
	"familial",
	"companionable",
	"affectionate",
	"acquaintance",
	"in_law",
	"lover"
];
/** A current of her nature a mod adds, on the terms the game's own keep.
 *  It bends where her rungs sit, never past the one below; it is dealt at a
 *  new game, after the game's own, and a woman has three at most, the
 *  game's first. Shown on her card once noticed (an outcome's
 *  `revealLatentTrait`). */
export interface ModLatent {
	/** `<your mod id>.<name>`. */
	id: string;
	/** Its name on her card once noticed: "Restless". */
	label: string;
	/** A few words under it: "can't sit still for long". */
	hint: string;
	/** What it does to her, for the encyclopedia. Default: `hint`. */
	what?: string;
	/** Per gate, how much harder (+) or easier (-) it is for her: -12 to 12. */
	categoryShift?: Partial<Record<string, number>>;
	/** Her chance of it at a new game, 0 to 0.35. Default 0: never dealt. */
	weight?: number;
}
/** The kinds of picture of her a state can change: an act's (`scene`),
 *  a look at her (`look`), her at a task (`task`). */
export type PictureStateKind = "scene" | "look" | "task";
/** A state of your mod's that changes how she is drawn (`api.addPictureState`):
 *  pregnancy, a tan, a tattoo. Her value goes into the picture's key as
 *  `ms-<tag>-<value>`, so her pictures in each value are kept apart from her
 *  plain ones, and your image filter reads it from the request's `scene`
 *  (`modStates`, by tag) to draw it. */
export interface ModPictureState {
	/** `<your mod id>.<name>`. */
	id: string;
	/** Its short name in the key: 1 to 8 lower-case letters or digits, held
	 *  by one mod only. */
	tag: string;
	/** What the player reads in the image studio, up to 40 characters. */
	name: string;
	/** Every value it can have, 1 to 8 of them, each 1 to 8 lower-case
	 *  letters or digits: `['showing', 'heavy']`. */
	values: string[];
	/** Her value now, or nothing when the state does not show on her (her
	 *  plain pictures). `who.id` is the woman pictured. Asked each time one of
	 *  her pictures' keys is made, so keep it quick; a value you did not list
	 *  counts as an error. */
	of(state: GameState, who: {
		readonly id: string;
	}): string | undefined | null | void;
	/** The kinds of picture it changes; all three when left out. */
	kinds?: PictureStateKind[];
	/** Offer her pictures in each value in the image studio's draw-ahead, as
	 *  a box the player ticks (it multiplies the pictures planned). */
	plan?: boolean;
}
/** A picture of your own (`api.addPicture`), drawn by the image server from
 *  your words, kept, and shown with a situation step's or an outcome's
 *  `picture`. */
export interface ModPicture {
	/** `<your mod id>.<name>`, the name 1 to 8 lower-case letters or digits. */
	id: string;
	/** Its mod's short name in the key: 1 to 8 lower-case letters or digits,
	 *  held by one mod only (use the same one for all your pictures). */
	tag: string;
	/** The words it is drawn from, up to 600 characters. */
	imageTags: string;
	/** Words it is drawn away from, up to 600 characters. */
	negativeImageTags?: string;
	/** Drawn as her, as she is now (her look, what she has on, the room, her
	 *  states), with your words for what she is doing. Left out: your words
	 *  are the whole picture. */
	withHer?: boolean;
	/** A whole number from 256 to 2048, a multiple of 8. */
	width?: number;
	height?: number;
	/** Offer it in the image studio's draw-ahead. */
	plan?: boolean;
}
/** A woman a mod offers at a new game (`api.addArchetype`), after the
 *  game's own on the picker. She is cut on one of the game's women
 *  (`base`): her look, her pictures and how fate leans for her come from
 *  that one. Her numbers are kept inside the span the game's women have.
 *  A save made with her keeps her whole, with or without your mod. */
export interface ModArchetype {
	/** `<your mod id>.<name>`. */
	id: string;
	/** Her name, up to 40 characters. */
	name: string;
	/** One sentence on the picker, up to 160 characters. */
	tagline: string;
	/** Her paragraph, up to 1500 characters. */
	backstory: string;
	/** The tagline and paragraph when the player starts her as not his wife
	 *  (no wedding, no husband); `tagline` and `backstory` when left out. */
	taglineNotWife?: string;
	backstoryNotWife?: string;
	/** The game's woman she is cut on: 'elena_farmgirl', 'mara_citygirl' or 'pippa_waif'. */
	base: string;
	/** Where her openness and confidence start, 0..100 ranges; kept inside
	 *  the game's women's span. The base's when left out. */
	startingTraits?: {
		openness?: {
			min: number;
			max: number;
		};
		confidence?: {
			min: number;
			max: number;
		};
	};
	/** How strictly she was raised, -1 loose to 1 strict. */
	raising?: number;
	/** Her innate attributes' lean, each no further than any of the game's
	 *  women lean on it: `{ wit: 10, charm: -5 }`. */
	attributeBias?: Partial<Record<string, number>>;
	/** Currents likelier for her: the game's, or your own from `addLatent`. */
	likely?: string[];
	/** Currents she never has. */
	suppressed?: string[];
	/** Where she sits on the "What is she like?" rows (the player can still
	 *  change them): `{ heart: 40, sexLove: -20 }`, or a row's option id. */
	personality?: Record<string, number | string>;
}
/** A dress of your own (`api.addOutfit`), cut on one of the game's outfits:
 *  how it comes off, what it shows and what men see are the base's; its
 *  pictures are its own, drawn from `imageTags`. Sleep and bath wear are
 *  the base's too. */
export interface ModOutfit {
	/** `<your mod's id>.<name>`. */
	id: string;
	/** Up to 80 characters: 'the red dress'. */
	name: string;
	/** Up to 300 characters, shown on the rail. */
	description?: string;
	/** The game's own outfit it is cut on: an id in `wayward.table('outfits')`
	 *  not starting `visit_`, `pk_` or `md_`. */
	base: string;
	/** The words its pictures are drawn from, up to 600 characters. */
	imageTags: string;
	/** What she has on above the waist with the skirt off, and below it with
	 *  the top off; the base's when left out. */
	halves?: {
		top: string;
		skirt: string;
	};
	negativeImageTags?: string;
	/** Gold at the clothier's; 0 is never sold. The base's when left out. */
	price?: number;
	/** 0 to 100: tips, men's eyes, whether it draws them. The base's when left out. */
	boldnessScore?: number;
	/** `'bedroom'`: lingerie, worn for sex. */
	says?: "bedroom";
	/** Its own pieces, 1 to 8 of the game's garment ids
	 *  (`wayward.table('garments')`), one dress at most, in place of the
	 *  base's: what comes off, what lifts and what a line calls it. `trousers`
	 *  and `shorts` have no hem, so nothing lifts them. The base's when left out. */
	garments?: string[];
}
/** The registers a pool's lines are written for (`addLines`). */
export type LineRegister = typeof LINE_REGISTERS[number];
/** A module another one needs, with the lowest version it works with
 *  (numbers compared part by part: 1.10 is after 1.9). */
export interface ModNeed {
	id: string;
	version?: string;
}
export interface WaywardMod {
	/** Unique and stable: `author.name`. The on/off choice is kept by it. */
	id: string;
	name: string;
	description?: string;
	author?: string;
	version?: string;
	/** The game's own mods only: ignored on a mod pushed onto
	 *  `__WAYWARD_MODS__`, which is always the player's to remove. */
	builtIn?: boolean;
	/** The game's own mods only: a built-in's reasons that hold even when the
	 *  player turns it off, by reason id. */
	keepsWhenOff?: readonly string[];
	/** The modules it needs, by id, or `{ id, version }` for the lowest
	 *  version it works with. It loads after them and is off while any of them
	 *  is; one that never loads, fails, or is older leaves it listed, not set up. */
	requires?: ReadonlyArray<string | ModNeed>;
	/** Modules, by id, to load after when they are installed, without
	 *  needing them: at startup it waits until each has loaded; one that
	 *  never comes holds it only until startup is done. Its place in every
	 *  list (reasons, hooks, content) is then after them. */
	loadAfter?: readonly string[];
	/** Modules, or features of them (`api.feature`: `<its id>.<name>`), by
	 *  id, that this one stands in for: while it is on, each is off, as if the
	 *  player had turned it off, and is back when this one is off. It loads
	 *  after each. Refused for one the game cannot run without, for its own
	 *  parts, and for one that already replaces this one. */
	replaces?: readonly string[];
	/** The api version it was written for (`wayward.version`). Newer than the
	 *  game's: not set up. Older: set up, with a warning to check the
	 *  changelog. Left out: taken as the game's. */
	apiVersion?: number;
	/** The game's own mods only: the game cannot run without it, so it has no
	 *  switch and nothing turns it off (the built-in "Sex"). */
	required?: boolean;
	/** May be async: a promise that fails takes back what it added. */
	setup(api: ModApi): void | Promise<void>;
}
/** Data a module adds to the game's content, in the shapes the game's own
 *  "Her people" and "World" modules use: who a backstory answer puts in her
 *  life and the moments of a visit to them; the town's customs, the world's
 *  dials, presets and roll shifts. A later module's entry for the same
 *  answer id, dial id or preset id wins; moments are added to the game's,
 *  and shifts add to the game's. Data only: no functions. */
export type ModContent = Pick<ContentModule, "households" | "householdStrictness" | "friends" | "siblings" | "homeByAnswer" | "familyVisitEvents" | "customs" | "worldDials" | "worldPresets" | "worldShifts">;
/** One ask, as a reason sees it: two people and what one wants of the other. */
export interface Ask {
	state: GameState;
	/** Who is asking, when it is a person (a dare from the husband toward a man is him). */
	asker: PersonRef | null;
	/** Who answers. */
	her: Wife;
	herId: CharacterId;
	/** What is asked, and how it is tiered. */
	act: AcceptanceCategory;
	def: CategoryDef;
	/** How the ask came: the door's own details (a customer, coin, a dare,
	 *  mid-act). Metadata, read it when it matters to the reason. */
	how: AcceptanceContext;
}
/** Where a reason writes: points on her answer, or a share of it. */
export interface ReasonScore {
	/** Points for or against. `group` decides how walls of the same kind
	 *  stack (`wall` soft-stacks against other walls); default `mood`. */
	points(label: string, points: number, group?: ScoreContribution["group"]): void;
	/** Scale her whole yes: 0.8 takes a fifth off it, 1.2 adds a fifth. */
	times(label: string, times: number): void;
	/** Decide her answer whatever the score says: `'yes'` (the default) or
	 *  `'no'`. A cheat: the Modules screen says so. The last mod in load order to force wins. A forced yes she
	 *  would have refused is hesitant, never eager, and carries her real
	 *  answer (`unforced`), so what she makes of it after is of something
	 *  pressed on her. */
	force(label: string, answer?: "yes" | "no"): void;
}
/** A reason anyone weighs when asked: read the ask, write to her answer. */
export interface Reason {
	id: string;
	/** What it is, in a few plain words, for the Modules screen. */
	name: string;
	apply(score: ReasonScore, ask: Ask): void;
}
/** A gate a mod adds: a new kind of yes she can be asked for. */
export interface ModGate {
	/** `<your mod id>.<name>`, e.g. `yourname.feet`. */
	id: string;
	/** The bar her yes must clear, 0..100 (a kiss 20, a handjob ~38, sex ~42).
	 *  Left out: the top of its kind among the game's gates (the hardest). */
	difficulty?: number;
	/** Which of her natures seeds it: a touch, or a sex act. Left out: 'sex'. */
	willingnessType?: "touch" | "sex";
	/** Asked far below her bar, it offends rather than gets a plain no; it also
	 *  keeps her husband from warming her into it over time. Left out: true. */
	hardBoundary?: boolean;
	/** How much it is from a man she barely knows, where that is more than its
	 *  difficulty (a kiss: 8 from her husband, 28 from a stranger). Left out:
	 *  the difficulty, never less. */
	fromAStranger?: number;
	/** Her tastes it reads (affinity tags: 'oral', 'submission', ...). */
	tastes?: string[];
	/** What it is, in a few words, as she or the readout names it ("her feet on him"). */
	words?: string;
	/** The same, when her husband asks it of her himself ("her feet on you"). Left out: `words`. */
	maritalWords?: string;
	/** The tier the town's customs judge it at, and how far it goes on each
	 *  line (shown, touched, handled, mouth, inside: 0..3). Left out: the
	 *  game's sex_vaginal's (sex; touched 3, handled 2, inside 2), so her
	 *  first-time brakes hold. Given, a line left out is 0. */
	facts?: {
		tier: ActTier;
		axes?: Partial<ActAxes>;
	};
	/** How far it goes as a betrayal of her husband when another man asks,
	 *  0..1 (a hand over her clothes 0.08, a handjob 0.28, sex 0.8, anal 1):
	 *  her loyalty weighs it, and a first time with him is a bigger step. Left
	 *  out: a sex gate is as final as sex_vaginal (0.8); a touch gate, as the
	 *  most final touch. */
	finality?: number;
	/** The gate just below it on her ladder (`'oral_giving'` sits after
	 *  `'manual_giving'`): whatever her nature, its bar stays a little above
	 *  that one's for her, so she never finds this easier. Read for a hard
	 *  boundary. Left out: none. */
	after?: string;
	/** Act ids (the game's or a mod's) that count as her having done this
	 *  before, with him or with anyone: what she has done is easier to say yes
	 *  to again. Your own acts with this gate count already. Left out: those only. */
	familiarFrom?: string[];
	/** What it costs her body, 0..40 (a handjob 10, oral 12, sex 20, rough or
	 *  anal 24): she tires, and wants it less once spent. Left out: the most of
	 *  the game's gates of its facts' tier (oral 12, manual 10, kisses and
	 *  touch 0); for tier sex, or no facts, sex_vaginal's (20). */
	energy?: number;
	/** How much of her resentment of her husband stands in front of it when he
	 *  asks, 0..1 (a hand over her dress 0.5, on her breasts 0.75, a kiss or
	 *  sex 1). Left out: 1. */
	resentment?: number;
	/** The openness she must allow herself to do it, 0..100, in the same points
	 *  as the game's acts (a look 20, a real kiss 30, a handjob 55, sex 75): past
	 *  it her standard walls the ask. Left out: the top of its kind among the
	 *  game's gates (touch 40, sex 75). */
	standard?: number;
	/** A marriage, or a lover, makes it proper: her standard does not hold it
	 *  against her husband or a man she is with. Left out: false, her standard
	 *  holds it whoever asks. */
	proper?: boolean;
	/** How much it weighs as a betrayal of her sister with her sister's husband,
	 *  where that is more than its `finality`, 0..1 (a chaste kiss 0.2, a real
	 *  one 0.35). Left out: the game's at its facts' tier (kiss 0.35, courting
	 *  0.2), else 0. */
	kissWeight?: number;
	/** Where it sits on the house's two ceilings, so the house can post it:
	 *  what it shows (0..3: dressed, breasts bare, naked) and touches (0..4:
	 *  over her dress, her breasts, her hand on him, sex). Left out: never on
	 *  the house's terms. */
	house?: {
		show: 0 | 1 | 2 | 3;
		touch: 0 | 1 | 2 | 3 | 4;
	};
	/** The action whose memory, how it went for her before, tilts her answer:
	 *  one of the game's (`kiss`, `grope_tits`, `ask_handjob`, ...) or your own
	 *  `<your mod id>.<name>`. Left out: none. */
	actionKey?: string;
	/** A dare through it. `ask`, what
	 *  it asks of her: company, words, show, touch, sex or alone (through a sex
	 *  gate, not company or alone); left out, sex for a sex gate, else touch.
	 *  `openness`, `confidence`: the most a yes may grow her openness and her
	 *  confidence to, 0..80 (the game's loosest, a dare in public, is 80); left
	 *  out, openness is the game's lowest for the same ask (show 30, touch 25,
	 *  sex 50, words 50, company 25; alone, the gate's difficulty), and
	 *  confidence is the openness cap. */
	dare?: {
		ask?: GateDareAsk;
		openness?: number;
		confidence?: number;
	};
	/** The marriage's unspoken "don't" on it, before he says a word, 0..45:
	 *  the wall is twice it (the game's sex 45, oral, hands and undressing 30,
	 *  a real kiss 15). Left out: the game's highest at its facts' tier (sex
	 *  45; oral, manual, intimate_touch, shown, topless, nude 30; kiss, touch
	 *  15; talk, dress, affection, courting, words none); no facts, 45. His
	 *  go-on reaches it as it reaches that game act. */
	marriageWall?: number;
	/** Being seen. `weight`: how much a watching room weighs on her, 0 to
	 *  3.2 (a hug 0.25, a real kiss 0.55, his hands over her dress 0.85,
	 *  showing her undergarments 1, a hand on her bare breast 2.7, a handjob
	 *  3.2; 1.6 and over is treated as explicit). It pairs with difficulty:
	 *  a lower difficulty needs a heavier weight to sit at the same public bar
	 *  (the game's hand acts 3.2 at 35 to 38, sex 2 at 42). `band`: the town's view,
	 *  'fine', 'improper', 'indecent' or 'obscene'. Each left out: the game's
	 *  highest at its facts' tier; no facts, sex's (2.4, obscene).
	 *  `displayOnly`: only being looked at, so an exhibitionist needs no
	 *  warming to it, a room is not shocked as if he touched her, and it is
	 *  not a man tonight; left out, read from facts: true when only `shown`
	 *  is above 0. `beforeFamily`: a couple does it in front of her family
	 *  without anyone minding (the game's: a kiss on the cheek); left out, false. */
	seen?: {
		weight?: number;
		band?: IndecencyBand;
		displayOnly?: boolean;
		beforeFamily?: boolean;
	};
	/** Him doing it to her, for her (his hand on her, his fingers, his mouth):
	 *  a man who leans to dominate her holds back from it. Left out, read from
	 *  facts: touched 3 and handled 0. Facts can't tell who an act is for; say
	 *  false if it isn't for her (a spanking, rough handling). */
	servesHer?: boolean;
	/** Her words for it, each left out
	 *  her generic line. `incredulous`: her no to her husband or lover when he
	 *  asks far past anything she has done ({w}, her name). `notHere`: her no
	 *  to him where people can see ({w}). `notHereKind`: which of her
	 *  not-here lines to strangers and the men she works for it takes (left
	 *  out: by its facts' tier; sex is sex, words and shown are words, the
	 *  rest touch). `whatIf`: his "What if …?" about it, both halves or
	 *  neither: `another` about another man (must hold {man}), `him` about
	 *  himself; given, it is offered in the what-if talk after the game's. */
	lines?: {
		incredulous?: string;
		notHere?: string;
		notHereKind?: GateNotHereKind;
		whatIf?: {
			another: string;
			him: string;
		};
	};
}
/** Which of her not-here lines a gate takes (`ModGate.lines.notHereKind`). */
export type GateNotHereKind = "touch" | "her_hand" | "on_her" | "mouth" | "sex" | "words";
/** What a dare asks of her (`ModGate.dare.ask`). */
export type GateDareAsk = "company" | "words" | "show" | "touch" | "sex" | "alone";
/** What `replaceOffer` may change in another module's paid offer. */
export interface OfferChange {
	label?: string;
	narration?: ModOffer["narration"];
	worth?: number;
}
/** A paid offer a mod adds (`api.addOffer`). A brief act, done where they
 *  stand: no scene, no hold. */
export interface ModOffer {
	/** `<your mod id>.<name>`. */
	id: string;
	/** What the player sees on its choice ("Accept (12g)" uses it). */
	label: string;
	/** Her gate for it: one whose kind is touch (a look, a kiss, a hand), never a
	 *  sex gate, which needs a scene and a room. */
	acceptanceCategory: string;
	/** Which of the game's lines it borrows, where it has none of its own:
	 *  `visual_brief`, `show`, `performance`, `kiss` or `touch`. */
	narrationCategory: "visual_brief" | "kiss" | "touch" | "sustained_exposure" | "show" | "performance" | "sexual";
	/** What it is worth to a man, before his means: held to what the game's
	 *  brief offers no harder than its gate are worth. Left out: that most. */
	worth?: number;
	/** What the act teaches her on a yes, small: her tastes only (`romantic`,
	 *  `exhibition`, `submission`, ...), each held to 0.1. */
	actAffinityBumps?: Partial<Record<string, number>>;
	/** Its own lines by outcome (`offer`, `eager`, `hesitant`, `refuse`,
	 *  `offended`), with {w} (her name), {p} (his), {gold}, {refusal}. */
	narration?: Partial<Record<"offer" | "eager" | "hesitant" | "refuse" | "offended", string[]>>;
	/** For a look: the gate of what he would see, so a man is not offered a
	 *  look at what she already shows that much. */
	looksAt?: string;
	/** How often a man reaches for it beside the game's offers (theirs run 2
	 *  to 8): 0 to 4. Left out: 1. */
	weight?: number;
}
export type CoreBodyPart = "cock" | "pussy" | "breasts";
type BodyPart$1 = CoreBodyPart | `${string}.${string}`;
/** The words a line uses for someone, in the shape of "they": he/him/his,
 *  she/her/her, they/them/their. `plural` takes "they are", not "they is". */
export interface Pronouns {
	they: string;
	them: string;
	their: string;
	theirs: string;
	themselves: string;
	plural?: boolean;
}
/** What someone has, and what they are called. */
interface Body$1 {
	parts: readonly BodyPart$1[];
	pronouns: Pronouns;
}
/** A mod's say over someone's body or pronouns: return what differs from the
 *  game's default (`parts`, `pronouns` or both), or undefined to leave them.
 *  Read each time it is asked, so it may change with the state. */
export interface BodyRule {
	id: string;
	/** What it does, in a few plain words, for the Modules screen. */
	name: string;
	bodyOf(state: GameState, who: PersonRef, standard: Body$1): Partial<Body$1> | undefined;
}
export type OptionActor = "woman" | "husband" | "player" | "patron" | "person";
export type OptionCadence = "minute" | "checkpoint" | "daily";
export type OptionChooser = "her" | "husband" | "engage" | "tactic" | "person" | "daily";
/** What a source is told about the moment it is asked in, read from the state. */
export interface OptionSourceCtx {
	chooser: OptionChooser;
	/** They weigh their own wants now (her re-check); always true for the others. */
	checkpoint: boolean;
	room: LocationId | null;
	/** Who could be had this minute: their woman is in the house (`her`), her
	 *  husband is about and free, no event up and no company (`him`). */
	reach: {
		her: boolean;
		him: boolean;
	};
}
/** Her answer to an option with a gate toward her, asked before it runs. */
export interface OptionAnswer {
	yes: boolean;
	outcome: "eager" | "hesitant" | "refuse" | "offended";
}
/** What a mod's `run` returns: an outcome the game applies by its own rules,
 *  and, with `saved`, this mod's own part of the game replaced in the same
 *  step (`ModSaved`; `null` clears it). Read it back with `api.saved.of(state)`. */
export type ModOutcome = Partial<EventOutcome> & {
	saved?: unknown;
	/** One of your situations (`addSituation`) to start now: its first step
	 *  is shown to the player. Refused while an event or a situation is up, or
	 *  while he is not in her room. */
	startSituation?: string;
	/** One of your pictures (`addPicture`), shown in place of hers until the
	 *  player's next action. */
	picture?: string;
	/** Gold off the debt (-) or onto it (+), whole: down as a payment (never
	 *  below 0), up as a deferred bill. */
	debtChange?: number;
};
/** A mod's own multi-step scene (`api.addSituation`), shown as the game's
 *  situations are: a card with choices, each choice one Undo step. */
export interface ModSituation {
	/** `<mod id>.<name>`. */
	id: string;
	/** The step shown first. */
	initialStepId: string;
	steps: Record<string, ModSituationStep>;
	/** When it may start by itself, read as the game's are (on the taproom
	 *  floor, with him in her room, now and then). Left out: it starts only
	 *  from an outcome's `startSituation`. */
	trigger?: (state: GameState) => boolean;
	/** Its chance each minute its trigger holds, 0 to 1, read from the state.
	 *  Left out: now and then, drawn with the game's own. */
	weight?: (state: GameState) => number;
	/** Days before its trigger may start it again. Unset, 1. */
	cooldownDays?: number;
}
export interface ModSituationStep {
	/** What the card says; a function is read when the step is shown. */
	text: string | ((state: GameState) => string);
	/** The step speaks to him ("you"): never shown while he is not in her
	 *  room (the situation ends instead). */
	needsWitness?: boolean;
	/** None: the step's text is the end, written to the log. */
	choices: ModSituationChoice[];
	/** One of your pictures (`addPicture`), shown in place of hers while the
	 *  step is up. */
	picture?: string;
}
export interface ModSituationChoice {
	id: string;
	label: string;
	description?: string;
	/** Hidden when false. */
	available?: (state: GameState) => boolean;
	/** What the choice does: an outcome (as an action's), and `next`, the step
	 *  that follows; no `next`, the situation ends. Left out: it goes nowhere
	 *  and ends it. A run that throws or is refused keeps the step up. */
	run?: (state: GameState) => (ModOutcome & {
		next?: string;
	}) | void;
}
/** A mod's answer to one of the game's events (`api.addChoice`): a button
 *  after the event's own. */
export interface ModEventChoice {
	/** `<mod id>.<name>`. */
	id: string;
	/** The button's words. */
	label: string;
	/** The line under it. */
	description?: string;
	/** Why it cannot be picked now (shown greyed, with the reason), or null. */
	available?(state: GameState, event: PendingEvent): string | null | undefined;
	/** What came of it, as an outcome; the event closes either way. */
	run(state: GameState, event: PendingEvent): ModOutcome | null | undefined | void;
}
/** One doable thing a source offers: its facts and its own act.
 *  `run` returns an outcome, which the game applies with all its checks;
 *  a mod cannot change the state any other way. The
 *  game's own sources may return the state their act made. */
export interface SourceOption extends MindOption {
	facts: OptionFacts;
	/** What it is called where it is listed (the husband's menu). */
	label?: string;
	run?(state: GameState, actor: PersonRef, answer?: OptionAnswer): ModOutcome | GameState | null | undefined | void;
}
/** Options for every chooser of its actors. */
export interface OptionSource {
	id: string;
	/** Default: every kind. */
	actors?: readonly OptionActor[];
	/** Default: `checkpoint`. */
	cadence?: OptionCadence;
	options(state: GameState, actor: PersonRef, ctx: OptionSourceCtx): readonly SourceOption[];
}
/** How she took a mod's action: `yes`; `no`, asked (or seen coming) and
 *  turned down; `unwelcome`, tried and it landed before she could stop it. */
export type ModVerbAnswer = "yes" | "no" | "unwelcome";
/** A new thing the player can do toward a woman of the house, on her card:
 *  rub her feet, give her a flower. Her answer goes through her gate as his
 *  own asks do (who he is to her, her standard, who sees, the stakes), then
 *  `run` says what came of it. */
export interface ModVerb {
	/** `<your mod id>.<name>`, e.g. `yourname.rub_feet`. */
	id: string;
	/** The button, a few words: "Rub her feet". */
	label: string;
	/** The button's title: what it does. */
	description?: string;
	/** Where it sits among her actions. Default `touch`. */
	family?: "talk" | "touch" | "intimate" | "care";
	/** `ask` first, or `try` it (she may see it coming). Default `['ask']`. */
	modes?: ReadonlyArray<"ask" | "try">;
	/** The room must have one of these (`tables`, `seating`, `bed`, ...). */
	rooms?: {
		any: readonly Affordance[];
		missing: string;
	};
	/** Minutes it takes, 0..120. */
	minutes: number;
	/** The gate her answer goes through: a core one (`touch_affection`,
	 *  `kiss_real`, ...) or yours from `addGate`. */
	gate: string;
	/** Who does it: `player` (the default), on her card only; or `anyone`:
	 *  the player, and the women of the house and her people, who choose it
	 *  as they choose the game's own (by how they feel toward her, and how
	 *  close they are). A patron chooses nothing toward her. With `anyone`,
	 *  an `intimate` action needs `leansOn`, and a `touch` or `intimate` one
	 *  needs `closer`. */
	by?: "player" | "anyone";
	/** `room` (the default): both in the room. `company`: sitting together. */
	together?: "room" | "company";
	/** What it fills for her, by need (`hygiene`, `company`, `comfort`,
	 *  `bladder`, `hunger`), 0..100: what anyone choosing it expects of it.
	 *  The filling itself is your outcome's. */
	fills?: Partial<Record<"hygiene" | "company" | "comfort" | "bladder" | "hunger", number>>;
	/** What wanting to do it leans on: tenderness (`romance`) or wanting (`desire`). */
	leansOn?: "romance" | "desire";
	/** Its step on the closeness ladder, 1..7 or its name (`friendly`,
	 *  `close`, `kiss`, `hands`, `under`, `mouth`, `sex`): a step past the next
	 *  one is a long shot, and costs the answer. */
	closer?: number | "friendly" | "close" | "kiss" | "hands" | "under" | "mouth" | "sex";
	/** Why it is not on offer now (a line for the greyed button), or nothing. */
	available?(state: GameState, her: CharacterId, ctx: ModVerbCtx): string | null | undefined;
	/** What came of it: an outcome (`ModOutcome`); its `logText` is the line,
	 *  written when the player is one of the two or can see the room. */
	run(state: GameState, her: CharacterId, answer: ModVerbAnswer, ctx: ModVerbCtx): ModOutcome | null | undefined | void;
}
/** Who does an action to whom, and where (`ModVerb.run`'s fourth argument). */
export interface ModVerbCtx {
	/** Who does it: the player, or (`by: 'anyone'`) a woman of the house or one of her people. */
	readonly actor: PersonRef;
	/** The woman it is done to (`her`, as a ref). */
	readonly target: PersonRef;
	readonly room: LocationId;
}
/** What a mod is given in `setup`. Everything it adds with an id (reasons,
 *  acts, gates, actions, body rules, conditions, moments, dials, presets) is
 *  named `<the mod's id>.<name>`; another id is refused and listed on the
 *  Modules screen. Panels and option sources are kept per mod. */
export interface ModApi {
	/** Add a reason to every yes or no. Reasons run in the order mods load;
	 *  `order` runs it before or after the named mods' reasons. */
	addReason(reason: Reason, order?: BeforeActionOrder): void;
	/** Add an act to the catalog (`SexAct`; `gate` is the
	 *  acceptance category her answer goes through). It is offered only while
	 *  the mod is on. */
	addAct(act: SexAct): void;
	/** Add a gate (`ModGate`): a new kind of yes, for an act's `gate`. A field
	 *  left out takes the cautious end (the hardest bar, a hard boundary). */
	addGate(gate: ModGate): void;
	/** Add a rule for who has which body and pronouns (`BodyRule`). The first
	 *  rule, in load order, that answers for someone wins. */
	addBodyRule(rule: BodyRule): void;
	/** The pronoun sets the game uses, to hand back from a rule. */
	pronouns: {
		he: Pronouns;
		she: Pronouns;
		they: Pronouns;
	};
	/** Hear the game's events (`ModEvent`), one kind or `'*'`.
	 *  Runs only while the mod is on; returns the way to stop. */
	on<T extends ModEventType | "*">(type: T, fn: (e: ModEventOf<T>) => void): () => void;
	/** Before each player action runs: hand back another action to run instead,
	 *  `{ refuse: 'why' }` to stop it (the player reads your mod's name and the
	 *  why), or nothing to let it be. It answers at once (no promise). Hooks run
	 *  in load order; `order` moves yours before or after other mods' (by id).
	 *  What it changes through `wayward` is in the click's one Undo step. A hook
	 *  that throws counts toward its mod's 3 errors; turning the mod off stops it.
	 *  Returns the way to stop. */
	beforeAction(fn: (action: PlayerAction, ctx: BeforeActionCtx) => BeforeActionAnswer, order?: BeforeActionOrder): () => void;
	/** Scale what a click changed, after it ran and before the events, in the
	 *  same Undo step. `fn` gets the changes (`ModDelta`: every woman's mood,
	 *  arousal, energy, trust, tabooWarming, annoyance; the tavern's service,
	 *  notoriety, renown) and returns factors, 0..2, by field (`{ trust: 0.5 }`)
	 *  or woman and field (`{ 'wife.trust': 0 }`); 0 stops the change. It scales
	 *  the click's net change after the fact: what happened inside the click
	 *  stands. Never gold. Returns the way to stop. */
	onDelta(fn: (changes: readonly ModDelta[]) => DeltaFactors | void | null | undefined, order?: BeforeActionOrder): () => void;
	/** Hear every minute that passes, inside a click too, on the state that
	 *  minute ended with. Read only: a write throws while developing and is
	 *  dropped in play. Hand back an outcome to change the game in that
	 *  minute, before the next (`TickAnswer`; checked as any outcome; none
	 *  while an event waits for the player). Returns the way to stop. */
	onTick(fn: (tick: ModTick, state: GameState) => TickAnswer, order?: BeforeActionOrder): () => void;
	/** A number from 0 to 1 for this mod: seeded from the game's dice and the
	 *  mod's id, so Undo and the same click give the same numbers; the game's
	 *  own rolls are left as they were. */
	random(): number;
	/** Tell the player something (up to 200 characters): `info` and `good` as a
	 *  line in the story log, "Your mod: text"; `warn`, or one sent outside a
	 *  click, at the top of the screen. One a click. */
	notify(text: string, opts?: {
		tone?: NoticeTone;
	}): void;
	/** Name what one of the game's picture buttons does with your mod (up to
	 *  24 characters), e.g. the workflow your image filter picks for it:
	 *  `redraw` (thumbs down), `more` (+, another version), `scene` (the
	 *  picture; shown in its details only). One mod per button, the first to
	 *  ask: another's is refused and listed on the Modules screen. `undefined`
	 *  takes yours off. */
	labelPictureButton(job: PictureButton, label: string | undefined): void;
	/** Tune one of the game's acts while your mod is on (`ActTune`): its words
	 *  (name, description, narration, pace labels) and its feel (pleasureRate,
	 *  stimulation, duration, each held to half and double the game's own). How
	 *  good it feels to her can warm her toward more; whether she says yes is
	 *  still her gate, which a tune never touches. One mod per field per act:
	 *  another's is refused and listed on the Modules screen. Your mod off, the
	 *  game's own values are back. */
	tuneAct(id: string, change: ActTune): void;
	/** Change one of the game's named rolls (`RollName`): `fn` gets the game's
	 *  chance, what the roll is about and the game, and gives back the chance
	 *  to use, 0 to 1. Several mods chain in load order (or as `order` asks),
	 *  each given the one before. Returns the way to stop. */
	tuneRoll<N extends RollName>(name: N, fn: (chance: number, ctx: Readonly<TunedRolls[N]>, state: GameState) => number, order?: BeforeActionOrder): () => void;
	/** Change a roll another module declared (`declareRoll`), by its full name,
	 *  `<module id>.<name>`: what `ctx` holds is that module's to say. */
	tuneRoll<C = Readonly<Record<string, unknown>>>(name: `${string}.${string}`, fn: (chance: number, ctx: C, state: GameState) => number, order?: BeforeActionOrder): () => void;
	/** A roll of yours other mods may tune (`tuneRoll('<your id>.<name>')`).
	 *  Returns your roll: give it your chance and what it is about, and it
	 *  gives back the chance as the mods that are on tune it (yours as it is
	 *  while none does). */
	declareRoll<C extends object = Record<string, unknown>>(name: string, about: string): (chance: number, ctx: C, state: GameState) => number;
	/** A pool of your lines other mods may add to (`addLines('<your id>.<name>', [...])`),
	 *  with the names its lines may use (`fills`: `['w', 'n']` for {w}, {n}).
	 *  Returns your picker: give it the game, your own line and the names, and
	 *  it gives back one line: yours while no mod adds to the pool, else one
	 *  picked among them by the moment (no random number drawn). */
	declarePool(name: string, spec: {
		fills: readonly string[];
		about?: string;
	}): (state: GameState, line: string, fill?: Readonly<Record<string, string>>) => string;
	/** An event of yours other mods hear (`on('<your id>.<name>', fn)`):
	 *  `detect` is given the game before and after each action and gives back
	 *  the events between them, a list of objects (their `type` is set for you). */
	declareEvent(name: string, detect: (before: GameState, after: GameState) => ReadonlyArray<Record<string, unknown>>, about?: string): void;
	/** Open one of the game's events to mods' choices (`addChoice('<your id>.<name>', ...)`):
	 *  `event`, the game's event; `pass`, the answer a mod's choice counts as
	 *  (`hidden`: one no button shows); `wayOut`, its own buttons that stay
	 *  last. The game's own modules only. */
	declareChoice(name: string, spec: {
		event: string;
		pass: string;
		hidden?: boolean;
		wayOut?: readonly string[];
		about?: string;
	}): void;
	/** A list of yours other mods add to, or take your own entries out of
	 *  (`ModList`): `label`, its name on the Modules screen; `own`, your
	 *  entries another may take out; `problem`, why an entry cannot be one, or
	 *  null. Offer its `add` and `replace` in the API you `publish`. */
	declareList<E extends {
		id: string;
	}>(name: string, spec: {
		label: string;
		own?: readonly string[];
		problem: (entry: unknown) => string | null;
	}): ModList<E> | undefined;
	/** Your module's own API, for other mods to ask for by your mod's id
	 *  (`use('<your id>')`). `make` is called once for each mod that asks, with
	 *  who asks (`ModCaller`), so what it adds is theirs. */
	publish(make: (caller: ModCaller) => object): void;
	/** Adjust each image request before it is sent (`ModImageRequest`). Give a
	 *  `version` and change it when the filter changes what it draws: pictures
	 *  drawn before are then drawn again where a renderer is up. */
	onImageRequest(fn: (req: ModImageRequest) => ModImageChange | Promise<ModImageChange>, opts?: ImageFilterOptions): () => void;
	/** Name who is in each picture (`ModPictureCast`: her, the man with her,
	 *  the men who joined), as a short id, or nothing: a picture is looked up,
	 *  drawn and kept under the game's key with the live mods' ids in it, so
	 *  two men you draw apart never share one, and a new id (his look edited)
	 *  draws him again. Asked each time a picture's key is made: keep it quick. */
	onPictureCast(fn: (cast: ModPictureCast) => PictureCastAnswer): () => void;
	/** Fix the save itself as it loads (`ModLoad`: an editable copy, and
	 *  whether this mod, and which version, was on when it was made): change
	 *  it or return a new one. Checked as any change; no Undo step. Your own
	 *  part of the save has `saved.version`. */
	onLoad(fn: (save: ModLoad) => GameState | void): () => void;
	/** Change her look words (`ModLookWords`: her archetype and its
	 *  `imageBase`, `imageNegative`), for every picture of her and `lookOf`.
	 *  Give a `version` and change it when the rule changes what it writes: a
	 *  scene's picture drawn under another is drawn again. Returns the way to stop. */
	addLookRule(fn: (look: ModLookWords) => LookRuleAnswer, opts?: {
		version?: string;
	}): () => void;
	/** Add lines to one of her pools of lines, by its name (`RegisterPool`):
	 *  said wherever the game says that pool's lines, after its own, while
	 *  this mod is on. Given by register, only registers the pool writes. A
	 *  line may use {w} (her name), {p} (the man) and {role} (what he is to
	 *  her), nothing else, and must be true with the two of them alone in the
	 *  house. The game's lines are never changed. */
	addLines(pool: RegisterPool, lines: Partial<Record<LineRegister, readonly string[]>>): void;
	/** Add lines to a pool given as a list: her small talk on one subject
	 *  (`smallTalk.<key>`, where the game has lines: {w} and the subject's own
	 *  names, {season}, {rentIn}, {when}, {teller}, {himName}, {bought}, {kin};
	 *  a weather or house line must be true for a visiting relative too), or
	 *  her day told (`dayAnswer.said.<crowd>.<tone>`, `dayAnswer.saidGuest.<tone>`,
	 *  `dayAnswer.opener.<tone>`, `dayTelling.<subject>`, `dayTelling.frame`).
	 *  A line a woman who does not run the tavern says has nothing of her job. */
	addLines(pool: ListPool, lines: readonly string[]): void;
	/** Add to her no to his advance (`herAnswer.<family>.no`, or `.offended`
	 *  for an angry no), by register, then how close they are: { familial:
	 *  { close: [...], distant: [...] } }. Only {w}; a line may open with it.
	 *  Her no names the act, never how he asked: the same lines answer a dare
	 *  on him. */
	addLines(pool: HerAnswerPool, lines: Partial<Record<LineRegister, {
		close?: readonly string[];
		distant?: readonly string[];
	}>>): void;
	/** Add what a man in the room is seen doing while the player waits, after
	 *  the game's own: by what is true of him (`patronIdle.<situation>`:
	 *  drunk, tipsy, oneCupLong, manyCups, lowPurse, wantsMore, watchesHer) or
	 *  who he is (`patronIdle.persona.<tag>`), said when that is so, as the
	 *  game's are. A line names him with {n} and may use {w} (her name) and his
	 *  pronouns ({they}, {their}, {them}, capitalised too), which follow a
	 *  woman patron. `watchesHer` is said only of a man, not too drunk, with
	 *  her on the floor: one line of the pool, picked by his name. */
	addLines(pool: `patronIdle.${string}`, lines: readonly string[]): void;
	/** Add her inner thoughts that give a current of hers away
	 *  (`latentTell.<current>.<fact>`: one of the game's currents, or yours
	 *  from `addLatent`). One comes to her only while the current is hers and
	 *  the fact holds: `onTheFloor` (men about), `boldDress`, `warm`,
	 *  `morningDressed` (dressing bold of a morning) or `afterHisHands` (after
	 *  a man's hands on her; `{p}` is his name). When one comes to her, the
	 *  player has found the current out. `{w}` is her name. */
	addLines(pool: `latentTell.${string}`, lines: readonly string[]): void;
	/** Add to a pool another module declared (`declarePool`), by its full
	 *  name, `<module id>.<name>`: the names a line may use are that module's to say. */
	addLines(pool: `${string}.${string}`, lines: readonly string[]): void;
	/** Answer the game's picture lookup before it reads its pictures
	 *  (`ModPictureLookup`: the key, the job): another key (served when a
	 *  picture is kept under it), `{ url }` (http(s) or a data:image, shown and
	 *  never kept), or nothing. The first mod to answer has its say. Returns the way to stop. */
	onPictureLookup(fn: (req: ModPictureLookup) => PictureLookupAnswer): () => void;
	/** Add a multi-step scene of your own (`ModSituation`), shown in the
	 *  situation card; start it with an outcome's `startSituation`, or give it
	 *  a `trigger`. */
	addSituation(situation: ModSituation): () => void;
	/** Share a live value (a function, a settings window, a data source) with
	 *  other mods, named `<your mod's id>.<name>`; giving the name again
	 *  replaces it. Not saved. */
	provide(name: string, value: unknown): void;
	/** Another module's API by its id (`publish`), or what a mod shares under
	 *  `name` (`provide`); undefined while that module is off or before it
	 *  gives it. List it in `requires` (or `loadAfter`) so it is set up first. */
	use<T = unknown>(name: string): T | undefined;
	/** This mod's own settings and notes, kept apart from saves (`ModStorage`). */
	storage: ModStorage;
	/** This mod's own part of the game: kept in the save, its export and load,
	 *  and undone with the step it was made in (`ModSaved`). */
	saved: ModSaved;
	/** A section of the mod's own (`ModPanel`): at the foot of the actions
	 *  column, or in the `slot` it names. */
	addPanel(panel: ModPanel): () => void;
	/** A button of the mod's own on one of the game's surfaces (`ModButton`),
	 *  drawn in that surface's own style. At most three show in a slot, in
	 *  load order, then "More…". Returns the way to take it away. */
	addButton(button: ModButton): () => void;
	/** A dress of your own (`ModOutfit`). Priced, it is on the clothier's
	 *  rail; an outcome's `giveOutfit` hangs it in her wardrobe and
	 *  `outfitChange` puts it on. Returns its id in play (use that one), or
	 *  undefined when refused. With your mod off she wears its base, and it
	 *  is hers again when your mod is back. */
	addOutfit(outfit: ModOutfit): string | undefined;
	/** Add a current of her nature (`ModLatent`): a gate made harder or
	 *  easier for a woman who has it, and her chance of it at a new game. */
	addLatent(latent: ModLatent): void;
	/** Offer a woman of your own at a new game (`ModArchetype`), cut on one
	 *  of the game's. Only at a new game: a woman already in play is who she is. */
	addArchetype(woman: ModArchetype): void;
	/** A state of yours that changes her pictures (`ModPictureState`): her
	 *  pictures in it get keys of their own, and the studio can draw them
	 *  ahead. */
	addPictureState(state: ModPictureState): void;
	/** A picture of your own (`ModPicture`), shown by a situation step's or
	 *  an outcome's `picture`; drawn the first time it is shown. */
	addPicture(picture: ModPicture): void;
	/** Draw a picture from words your mod made in play (`ModDraw`), through
	 *  the game: the player's image server, its queue, the pictures already
	 *  kept, and the game's prompt gate. Kept under its key: asked again, it
	 *  is served, not drawn (`fresh` draws again). Three of your mod's draw at
	 *  once; the rest wait their turn. `done` gives `{ url, key }`, or null
	 *  when it is refused (the console says why), cancelled or not drawn. */
	drawPicture(req: ModDraw): ModDrawing;
	/** Show a picture in her picture box (`{ url }`, http(s) or a
	 *  data:image, or `{ key }`, one kept such as `drawPicture` gives) until
	 *  the game would show another picture of her (`until: 'next'`, the
	 *  default), or until the scene up now ends (`'scene-end'`). What the
	 *  game's own key serves does not change. Returns the way to take it away. */
	showPicture(what: {
		url: string;
	} | {
		key: string;
	}, opts?: {
		until?: ShownUntil;
	}): () => void;
	/** Keep a picture from elsewhere (your own backend, a file) under `key`
	 *  (1 to 8 of a-z and 0-9), by its address: http(s) or a data:image. It is
	 *  kept as `drawPicture` keeps its own, under the key this gives back, so
	 *  `onPictureLookup` and `showPicture` serve it; kept again, the new one
	 *  replaces it. Null when refused (the console says why). */
	keepPicture(key: string, url: string): Promise<string | null>;
	/** A page of your own (`ModPage`), opened by `openPage` from a player's
	 *  click, or by its button in your mod's details on the Modules screen.
	 *  Returns the way to take it away. */
	addPage(page: ModPage): () => void;
	/** Open one of your pages, in place of any other mod's. Only from a
	 *  player's click (a button in your panel, a choice, an action); otherwise
	 *  it says so in the console and returns false. */
	openPage(id: string): boolean;
	/** Someone's look in `state`, read fresh and frozen (`ModLook`): base
	 *  tags, negative tags, checkpoint, a fingerprint that changes with them,
	 *  what anyone can see, sex as drawn, age. For the women of the game, a
	 *  patron (a man's face tags, with no fingerprint) and the women of her
	 *  people. Undefined for anyone not drawn: the player, the men of her people. */
	lookOf(state: GameState, ref: PersonRef): ModLook | undefined;
	/** One of the game's own reasons (`gameReasonIds()`), to run in your own:
	 *  `apply(score, ask)` on the ask your reason is given. With "Reasons"
	 *  turned off, a mod can put back the ones it wants, changed or as they
	 *  are. Undefined for an id the game has not.
	 *  @deprecated Goes after this dev build: use `api.use('wayward.her-reasons').reason(id)`.
	 */
	gameReason(id: string): Reason | undefined;
	/** The ids of the game's own reasons, in the order the game weighs them.
	 *  @deprecated Goes after this dev build: use `api.use('wayward.her-reasons').ids()`.
	 */
	gameReasonIds(): string[];
	/** Options any chooser of its actors weighs with the game's own (`OptionSource`). */
	addOptionSource(source: OptionSource): void;
	/** A condition kind for plans' `requires` and `effects`, `<mod id>.<name>`. */
	addCondition(kind: string, check: ConditionKind): void;
	/** Something new the player can do toward a woman of the house (`ModVerb`). */
	addVerb(verb: ModVerb): void;
	/** Take some of the game's own buttons off the player's menus while this
	 *  mod is on, when it gives its own way instead. Each id is a verb's (`flirt`, `kiss`, `ask_sex`) or a talk
	 *  topic's (`compliment`), or a prefix ending in `*` (`remark_*`). They
	 *  leave the player's verb lists on her card and a patron's and her talk
	 *  menus; the characters' own choices still use them. Never shelved: the ways out and
	 *  the stops (getting up, Stop, telling a man to step back, throwing a man
	 *  out, Back). The Modules screen lists what each mod shelves. */
	shelve(ids: string | readonly string[]): void;
	/** One more answer to one of the game's events (`ModEventChoice`): the
	 *  events listed in `ModChoiceEvent` (an alert as `alert:<kind>`). Picked, it
	 *  counts as letting the event pass, and your outcome goes on top. */
	addChoice(event: ModChoiceEvent | `${string}.${string}`, choice: ModEventChoice): void;
	/** An option of your own on one of the game's menus (`ModMenuOption`), by
	 *  the menu's name (`wayward.<name>`, or a module's `<module id>.<name>`):
	 *  shown after the menu's own, and picked, her answer through its `gate`
	 *  if it has one, then its outcome. The menus a mod reaches are in the
	 *  guide. Returns the way to take it off. */
	addOption(menu: string, option: ModMenuOption): () => void;
	/** Change an option already on one of the game's menus (`ModMenuChange`):
	 *  the game's own, by its id on that menu, or another mod's, by its option
	 *  id. New words, when it shows, why it is greyed, or what picking it does
	 *  (`run`, with her answer through `gate`). A menu's way out (Back, Stop,
	 *  the answer that lets an event pass) only takes new words. Two mods
	 *  changing one option: each part, the later loaded wins; either one
	 *  taking it off or greying it does. Returns the way to undo the change. */
	changeOption(menu: string, id: string, change: ModMenuChange): () => void;
	/** Take an option off one of the game's menus while your mod is on: the
	 *  game's own, by its id on that menu, or another mod's. Never a way out.
	 *  Returns the way to put it back. */
	removeOption(menu: string, id: string): () => void;
	/** Content in the game's own shapes (`ModContent`): her household and
	 *  people by backstory answer, moments of a visit to them, the town's
	 *  customs, the world's dials, presets and roll shifts. The first module
	 *  to add an entry keeps it: another's with the same key or id is refused. */
	addContent(part: ModContent): void;
	/** Swap one whole entry another module added for `entry`: a household
	 *  or other answer-keyed entry by answer id; a moment,
	 *  dial or preset by its id (the entry keeps it); a custom by its field
	 *  (`base`, `inPublic`); one roll shift term by its entry and source,
	 *  `intent.interested/world:vice`, given its new span (0 or `[]` takes it
	 *  away), or a whole shift entry (`intent.<entry>`, `tacticStyle.<entry>`,
	 *  `openness`) given its list of terms.
	 *  Refused for an entry no module loaded before this one added, for this
	 *  mod's own, and for one another module already replaces. Turned off,
	 *  the original is back; the player's settings are kept. */
	replaceContent<S extends keyof ModContent>(section: S, id: string, entry: ContentEntry<S>): void;
	/** A dare the player can push her to (`ModDare`): on the "Push her
	 *  further" menu in its group, answered through her gate like the game's.
	 *  Checked when added; refused, with why, under the mod.
	 *  @deprecated Goes after this dev build: use `api.addOption('wayward.talk.dare.<list>', option)` on her dare list, or `api.use('wayward.dares').add(dare)`.
	 */
	addDare(dare: ModDare): void;
	/** A paid offer a man can put to her on the floor (`ModOffer`): a brief
	 *  act through a touch gate, paid, a line. Its rank and its worth are placed
	 *  among the game's tiers by its gate. Checked when the game places it;
	 *  refused, with why, under the mod.
	 *  @deprecated Goes after this dev build: use `api.use('wayward.paid-offers').add(offer)`.
	 */
	addOffer(offer: ModOffer): void;
	/** Change the words of another module's paid offer (the game's included),
	 *  and its worth where it has a fixed one, held to half and double. The
	 *  first mod to change an offer keeps it; another is refused and listed.
	 *  @deprecated Goes after this dev build: use `api.use('wayward.paid-offers').replace(id, change)`.
	 */
	replaceOffer(id: string, change: OfferChange): void;
	/** Swap one whole dare another module added (the game's included) for
	 *  yours, which keeps its id; the A2 rules of `replaceContent`.
	 *  @deprecated Goes after this dev build: use `api.changeOption('wayward.talk.dare.<list>', id, change)` on her dare list, or `api.use('wayward.dares').replace(id, dare)`.
	 */
	replaceDare(id: string, dare: ModDare): void;
	/** A part of this mod that other mods can replace whole: what `setup`
	 *  adds belongs to the feature `<this mod's id>.<name>`, which is listed
	 *  under this mod, is on only while this mod is, has its own switch, and is
	 *  off while a mod that `replaces` it is on. Its ids may start with this
	 *  mod's id. */
	feature(name: string, setup: (api: ModApi) => void | Promise<void>): void;
	/** A family of dares folded into one menu entry (`ModDare.family`).
	 *  @deprecated Goes after this dev build: use `api.use('wayward.dares').addFamily(family)`.
	 */
	addDareFamily(family: ModDareFamily): void;
	/** A dare's lines built the game's way: her lover's whole line, and the act
	 *  a woman who is not his lover does after her own answer.
	 *  @deprecated Goes after this dev build: use `api.use('wayward.dares').text(lines)`.
	 */
	dareText(lines: DareLines): DareOutcomeText;
}
/** A dare, in the game's own shape. Its `id` starts with the mod's id. Its
 *  consequences take the state and the man and return the state: for her
 *  stats, traits or feelings prefer an outcome (a verb's or an
 *  option's `run`), which keeps the game's checks; a consequence is trusted
 *  as written. */
export type ModDare = DareDefinition;
/** A family of dares, one entry on the menu; `prompt` asks which. */
export interface ModDareFamily {
	id: string;
	label: string;
	description: string;
	prompt: string;
}
export type DareLines = Parameters<typeof dareText>[0];
/** One entry of a content section, as `replaceContent` takes it. */
export type ContentEntry<S extends keyof ModContent> = S extends "worldShifts" ? readonly WorldTerm[] | number : NonNullable<ModContent[S]> extends ReadonlyArray<infer E> ? E : NonNullable<NonNullable<ModContent[S]>[keyof NonNullable<ModContent[S]>]>;
/** The game's functions a mod may call by a name that stays from version to
 *  version (`wayward.fn`). A name whose arguments or meaning change gets a
 *  new name and the old one stops answering. A call writes nothing: it takes
 *  copies of its arguments and hands back a frozen answer. */
export interface WaywardFns {
	/** A person's attributes as they act now (body and effects applied): the
	 *  numbers her card and the game's checks use. Pass the person, e.g.
	 *  `wayward.wife`, or one of `wayward.state.customers`. */
	effectiveAttributes(who: {
		attributes?: CharacterAttributes;
		attributeEffects?: unknown[];
		derangement?: number;
		body?: unknown;
	}): CharacterAttributes;
	/** An opposed roll of two attribute values (0 to 100): the attacker wins
	 *  on the margin plus a random spread (default the game's). It rolls the
	 *  game's own dice, as `Math.random` in a reason does: what comes after it
	 *  in the save rolls on from there. For a roll that stays the same after
	 *  Undo, use `api.random()`. */
	opposedRoll(attacker: number, defender: number, opts?: {
		spread?: number;
	}): ContestResult;
	/** The attacker's chance of winning `opposedRoll`, without rolling: 0 to 1. */
	opposedOdds(attacker: number, defender: number, opts?: {
		spread?: number;
	}): number;
	/** Whether the game lets this patron start, join or be drawn into a moment
	 *  with her: false for a woman patron of the game's, who drinks, talks and
	 *  watches. Pass the state and the patron (one of `wayward.state.customers`,
	 *  or `{ name }`). */
	patronMayPursue(state: GameState, patron: {
		name: string;
	}): boolean;
}
/** The game's tables a mod may read by a name that stays (`wayward.table`):
 *  frozen, the same object every time. */
export interface WaywardTables {
	/** Every outfit worn in play, with its id, name, description, picture words
	 *  and garments: the game's own, then visitors' dresses (`visit_`), packs'
	 *  own (`pk_`) and mods' (`md_`). */
	outfits: readonly OutfitDefinition[];
	/** Each garment by id: its noun, picture words, what it covers, its layer and edges. */
	garments: Readonly<Record<string, Garment>>;
	/** Each scene's picture lines, by scene id (`kissing`, `sex`, ...): a picture
	 *  request's `scene.act` names one. */
	sceneVariants: Readonly<Record<string, readonly string[]>>;
	/** The picture lines of a scene in his bed, which it draws from instead
	 *  of `sceneVariants`, by scene id. */
	inBedVariants: Readonly<Record<string, readonly string[]>>;
	/** Each task's picture words, by task id (a picture request's `scene.act` for a task). */
	taskLines: Readonly<Record<string, string>>;
	/** Each room's picture words, by room id (empty for a room dressed per picture). */
	roomLines: Readonly<Record<string, string>>;
}
/** The `wayward` object (`window.wayward`): read and change the game, hear
 *  its events. Every change is checked and is one Undo step. */
export interface Wayward {
	/** The version of the events' shapes and these calls. */
	readonly version: number;
	/** Prints how to use it. */
	help(): void;
	/** A copy of the whole game. */
	readonly state: GameState;
	/** A copy of the woman the game is about. */
	readonly wife: Wife;
	/** A copy of one part, by a dotted path: `'wife.attributes'`, `'economy.gold'`. */
	get(path: string): unknown;
	/** The scenes going on now. */
	readonly scenes: Array<{
		who: PersonRef;
		with: PersonRef;
		act: string;
	}>;
	/** Change one value; the path must exist and the value be of its kind. Returns the value kept. */
	set(path: string, value: unknown): unknown;
	/** Take one item out of a list, the rest moving up: `'wife.feelings.1'`. */
	remove(path: string): void;
	/** Change anything on a copy (`s.wife` is her); kept when it passes the
	 *  check. `{ join: true }`: it rides in the step just taken, so one Undo
	 *  takes back both (a change heard from an event always does). */
	edit(fn: (draft: GameState & {
		wife: Wife;
	}) => GameState | void, opts?: {
		join?: boolean;
	}): void;
	/** A change by the game's own rules: `{ wifeStatDeltas: { mood: 5 } }`,
	 *  or `{ startSituation: '<id>' }` to start one of your situations; `join`
	 *  as on `edit`. */
	apply(outcome: Partial<EventOutcome> & {
		startSituation?: string;
	}, opts?: {
		join?: boolean;
	}): void;
	/** Hear events; returns the way to stop. Pass `{ mod }` so the hook belongs to your mod. */
	on<T extends ModEventType | "*">(type: T, fn: (e: ModEventOf<T>) => void, opts?: {
		mod?: string;
	}): () => void;
	/** Adjust each picture's request before it is drawn; returns the way to stop. */
	onImageRequest(fn: (req: ModImageRequest) => ModImageChange | Promise<ModImageChange>, opts?: {
		mod?: string;
	} & ImageFilterOptions): () => void;
	/** Name who is in each picture (`ModApi.onPictureCast`); returns the way to stop. */
	onPictureCast(fn: (cast: ModPictureCast) => PictureCastAnswer, opts?: {
		mod?: string;
	}): () => void;
	/** A mod's own settings, kept apart from saves. */
	storage(modId: string): ModStorage;
	/** A panel of the mod's own (in its `slot`, unset the actions column); returns the way to remove it. */
	addPanel(panel: ModPanel, opts?: {
		mod?: string;
	}): () => void;
	/** A button of the mod's own on one of the game's surfaces; returns the way to remove it. */
	addButton(button: ModButton, opts?: {
		mod?: string;
	}): () => void;
	/** A number from 0 to 1 for a mod (`{ mod }` gives it the mod's own
	 *  stream): the same after Undo and the same click; the game's own dice
	 *  are left alone. */
	random(opts?: {
		mod?: string;
	}): number;
	/** As `ModApi.lookOf`, in the game on screen. */
	lookOf(ref: PersonRef): ModLook | undefined;
	/** As `ModApi.notify`; pass `{ mod }` so the notice names your mod. */
	notify(text: string, opts?: {
		tone?: NoticeTone;
		mod?: string;
	}): void;
	/** Do what the player can do, as one click: it goes through every mod's
	 *  `beforeAction`, is one Undo step, and raises its events. The action
	 *  types are in REFERENCE.md. Not from inside a hook. */
	act(action: PlayerAction): void;
	/** Take back the last step, as the Undo button does; false when there is
	 *  none. Not from inside a hook. */
	undo(): boolean;
	/** Put back the step the last `wayward.undo()` took back, as a new step
	 *  (Undo takes it back again); false when there is none, or anything has
	 *  happened since. The player's own Undo is not redone. Not from inside a hook. */
	redo(): boolean;
	/** The player's last click again, from where it began, with fresh dice:
	 *  what it rolled is rolled again. False when the last step was not a
	 *  click (a mod's change came after it) or there is none. Undo takes back
	 *  the new roll, to before the click. Not from inside a hook. */
	reroll(): boolean;
	/** Let time pass by the game's own clock (the player's wait), 1 to 1440
	 *  minutes; it stops early when something needs him, as his wait does.
	 *  Returns the minutes that passed. Not from inside a hook. */
	advanceTime(minutes: number): number;
	/** As `ModApi.beforeAction`; pass `{ mod }` so the hook belongs to your mod. */
	beforeAction(fn: (action: PlayerAction, ctx: BeforeActionCtx) => BeforeActionAnswer, opts?: {
		mod?: string;
	} & BeforeActionOrder): () => void;
	/** Each module's time over the recent clicks, slowest first, and the
	 *  clicks' own. A player's mod is always timed; `profile(true)` times the
	 *  game's own modules too, `profile(false)` stops. */
	profile(on?: boolean): ModTimes;
	/** Every installed module, as the Modules screen lists it (`ModListing`):
	 *  whether it is on, its version, what it adds and hooks, and its errors
	 *  (`error`, `hookError`, `warnings`). A copy. */
	mods(): ModListing[];
	/** Change her look words (`ModApi.addLookRule`); returns the way to stop. */
	addLookRule(fn: (look: ModLookWords) => LookRuleAnswer, opts?: {
		mod?: string;
		version?: string;
	}): () => void;
	/** Answer the picture lookup (`ModApi.onPictureLookup`); returns the way to stop. */
	onPictureLookup(fn: (req: ModPictureLookup) => PictureLookupAnswer, opts?: {
		mod?: string;
	}): () => void;
	/** What a mod shares under `name` (`ModApi.use`). */
	use<T = unknown>(name: string): T | undefined;
	/** One of the game's functions by its stable name (`WaywardFns`);
	 *  undefined when this version has no such name, so a mod switches that one
	 *  feature off. `help()` lists the names. */
	fn<K extends keyof WaywardFns>(name: K): WaywardFns[K] | undefined;
	fn(name: string): ((...args: any[]) => unknown) | undefined;
	/** One of the game's tables by its stable name (`WaywardTables`), frozen;
	 *  undefined when this version has no such name. */
	table<K extends keyof WaywardTables>(name: K): WaywardTables[K] | undefined;
	table(name: string): unknown;
}
/** Time per click, in ms, over the recent clicks (`wayward.profile`). */
export interface ModTimes {
	clicks: number;
	msPerClick: number;
	modules: Array<{
		owner: string;
		msPerClick: number;
		worstMs: number;
		calls: number;
	}>;
}
/** What `use('wayward.paid-offers')` gives a mod: what it adds is its own,
 *  checked and refused the same as the game's offers. */
export interface PaidOffersApi {
	/** A paid offer a man can put to her on the floor (`ModOffer`): a brief
	 *  act through a touch gate, paid, a line. Its rank and its worth are placed
	 *  among the game's tiers by its gate. Checked when the game places it;
	 *  refused, with why, under the mod. */
	add(offer: ModOffer): void;
	/** Change the words of another module's paid offer (the game's included),
	 *  and its worth where it has a fixed one, held to half and double. The
	 *  first mod to change an offer keeps it; another is refused and listed. */
	replace(id: string, change: OfferChange): void;
}
/** What `wayward.house.renter_stays` is told beside the chance: each morning
 *  his booking runs out, the chance a lodger asks for the room another night. */
export interface RenterStaysContext {
	renter: string;
	nights: number;
}
/** What `wayward.house.sight` is told beside the chance: can you see what
 *  happens in `room` from `from`, 1 or 0 in the game (your room with its door
 *  open to you, or the next room where nothing shuts it off). Not drawn:
 *  0.5 or more is seen. Read wherever the game asks whether you saw it. */
export interface SightContext {
	from: LocationId;
	room: LocationId;
}
/** What `use('wayward.house')` gives a mod. Reads change nothing; each call
 *  gives back the state, changed or the same object when it cannot be done,
 *  for `wayward.edit(s => house.bringBack(s, 'Bram Cole'))` to keep. */
export interface HouseApi {
	/** A man's chance this minute to flirt with her, 0 to 1, as the night's
	 *  event roll has it now: he notices her, the room picks him among the men
	 *  who do, he keeps to his seat, and his table turns up a flirt. 0 for a
	 *  man not on her floor. */
	flirtChance(state: GameState, customerId: string): number;
	/** What a bath service is worth for this man now, 0 to 1: the repeat cut
	 *  (the same service for the same man soon after is worth less). */
	bathRepeat(state: GameState, customerId: string, serviceId: string): number;
	/** Forget her repeats of a bath service for this man, or of every service when none is named. */
	clearBathRepeats(state: GameState, customerId: string, serviceId?: string): GameState;
	/** A man the house has met (\`state.patronRecords\`, by name) comes in, as a
	 *  regular does: into the taproom, with his arrival line. Only while the
	 *  house is open and he is not already in it. */
	bringBack(state: GameState, name: string): GameState;
}
/** What `wayward.collector.comes` is told beside the chance. Each morning the
 *  debt is owed and no visit is set: the chance he comes tonight. The game's
 *  is 1 or 0: 1 when the debt is at least four weeks' rent and his week is up
 *  (`daysSinceLast` 7 or more, or null: he has not come yet). With nothing
 *  owed he never comes. */
export interface CollectorComesContext {
	debt: number;
	weeklyRent: number;
	daysSinceLast: number | null;
}
/** What `wayward.collector.interest` is told beside the chance: the loan's
 *  weekly rate, 0.05 in the game: added at each week's close, the part of a
 *  payment that only keeps pace, and what carrying his parcel forgives for the week. */
export interface CollectorInterestContext {
	debt: number;
}
declare const COLLECTOR_POOLS: {
	readonly "demand.grace": readonly [
		"w",
		"n"
	];
	readonly "demand.errand": readonly [
		"w",
		"n"
	];
	readonly "demand.crew": readonly [
		"w",
		"n"
	];
	readonly "demand.company": readonly [
		"w",
		"n"
	];
	readonly "menace.cold": readonly [
		"n"
	];
	readonly "menace.tired": readonly [
		"n"
	];
	readonly "menace.hard": readonly [
		"n"
	];
	readonly "leaves.finished": readonly [
		"n",
		"out"
	];
	readonly "leaves.stopped": readonly [
		"n",
		"out"
	];
	readonly "leaves.nothing": readonly [
		"n",
		"out"
	];
};
export type CollectorPool = keyof typeof COLLECTOR_POOLS;
/** What he weighs his arrangements by tonight, beside the state: what is
 *  owed, the week's rent, his standing with her (0 to 1) and how familiar he
 *  has grown (0 to 1, his visits up to five). */
export interface CollectorDemandContext {
	debt: number;
	weeklyRent: number;
	favor: number;
	familiarity: number;
}
/** One of his arrangements, of a mod's own (`CollectorApi.addDemand`): he
 *  puts it on the table when it pulls hardest of his, the player takes it
 *  or pushes back. */
export interface CollectorDemand {
	/** `<mod id>.<name>`. */
	id: string;
	/** The player's button to take it: "Hand him the cellar key". */
	label: string;
	/** His words as he puts it on the table: text, or read from the state. */
	line: string | ((state: GameState) => string);
	/** How hard he reaches for it tonight, beside his own: about 0.3 for
	 *  "empty the till", 0.4 to 1.1 for the parcel, 0.45 to 0.85 for the crew,
	 *  0 to 1.6 for her company as he grows familiar. Null (or nothing): not on
	 *  the table tonight. */
	pull: (state: GameState, ctx: CollectorDemandContext) => number | null | undefined | void;
	/** What taking it does: an outcome (`ModOutcome`, with `debtChange` for
	 *  what comes off). The visit ends first, as his own arrangements end it
	 *  (his week starts again). */
	take?: (state: GameState) => ModOutcome | null | undefined | void;
	/** It is her he asks for: on the table only when his "company" could be
	 *  (a room free, she awake, him familiar enough with her). Taken, the
	 *  player sends her as with "company": every ask in the room is hers to
	 *  answer, and what she gives comes off the debt at the game's price. */
	withHer?: boolean;
}
/** The collector's API, `api.use<CollectorApi>('wayward.collector')`. */
export interface CollectorApi {
	/** One of his arrangements, of your own (`CollectorDemand`). */
	addDemand(demand: CollectorDemand): void;
	/** Take one of his own arrangements out of his book ("grace": empty the
	 *  till, "errand": the parcel, "crew": sign on, "company": her), and put
	 *  `demand` in, or nothing (`null`). One mod takes each out. */
	replaceDemand(kind: "grace" | "errand" | "crew" | "company", demand: CollectorDemand | null): void;
	/** Whether `ref` is the collector, whatever name he gives. */
	isHim(state: GameState, ref: PersonRef | null | undefined): boolean;
}
export type ConfessionCeremony = "raw" | "practised" | "braced" | "routine" | "unashamed";
/** What `wayward.her-word.tells` is told beside the chance. Each time she decides what to say about a
 *  secret: her readiness to tell, 0 to 1 (the game's is her score over 100, from her honesty, who is
 *  asking, how heavy it is, her guilt, a line he drew, drink). At `confessAt` (0.55) or more she tells it
 *  all, at `partialAt` (0.32) or more part of it, below that she denies it. */
export interface HerWordTellsContext {
	/** Her score before any mod, 0 to 100 or a little past either end. */
	score: number;
	confessAt: number;
	partialAt: number;
	/** Who she is telling: the husband (`player`), a patron, or anyone else. */
	audience: "player" | "patron" | "other";
	/** How heavy the thing is, 0 to 1: a hand on her thigh about 0.1, bed with a man 1. */
	severity: number;
	/** Her shame about it, 0 to 100. */
	shame: number;
	/** Nobody asked: she would volunteer it. */
	unprompted: boolean;
}
/** What `wayward.her-word.asks-not-alone` is told beside the chance. After each moment is written, while she
 *  has not asked yet: the chance she asks him, when he is next back, not to leave her alone with the men
 *  while the house is open. The game's is 1 or 0: 1 once `hurts` reaches `askAfter` (2), the nights in the
 *  last week he was out and a man did what she did not want. She never asks with no such night to name. */
export interface HerWordAsksNotAloneContext {
	hurts: number;
	askAfter: number;
}
/** How she delivers a confession, from the ones before it and how he took them: `raw` (her first, or few),
 *  `practised` (she has told him before), `braced` (he has been hard on it), `routine` (it is how they
 *  talk now), `unashamed` (he has asked for it). */
export type ConfessionManner = ConfessionCeremony;
/** `api.use('wayward.her-word')`. Reads only: nothing here changes the game or draws a number. */
export interface HerWordApi {
	/** How well her story holds, 0 to 100, if she hid something now: `answer` `deny` (a flat no) or
	 *  `partial` (half of it, easier to hold). From her wit, her composure and her practice at lying, less
	 *  her `shame` about it (0 to 100), drink, and how heavy it is (`severity`, 0 to 1). Whoever hears it
	 *  matches his wit against this in an opposed check: he catches her when he wins, plainly when by a wide margin. `characterId`:
	 *  one of the women, her when left out. */
	lieCover(state: GameState, q: {
		answer: "deny" | "partial";
		severity: number;
		shame?: number;
		characterId?: string;
	}): number;
	/** How she would deliver her next confession to him (`ConfessionManner`). */
	confessionManner(state: GameState): ConfessionManner;
}
export {
	Body$1 as Body,
};
export {};

declare global {
	interface Window {
		/** Push your mod here: `(window.__WAYWARD_MODS__ ||= []).push({ ... })`. */
		__WAYWARD_MODS__?: WaywardMod[];
		/** The mods folder's load order (load-order.js): file paths inside mods/, in the order they load. */
		__WAYWARD_MOD_FILES__?: string[];
		wayward?: Wayward;
	}
	/** The `wayward` object: read and change the game, hear its events. */
	const wayward: Wayward;
}
