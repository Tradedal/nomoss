// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Function as Fn, Schema } from "effect";
import { Stripeaddress, Stripefile } from "./common.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const Stripeissuing_cardholder_company =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        tax_id_provided: Schema.Boolean.annotate({
          description: "Whether the company's business ID number was provided.",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripeissuing_cardholder_company",
      title: "IssuingCardholderCompany",
      description: "",
    }),
  );
export type Stripeissuing_cardholder_company =
  typeof Stripeissuing_cardholder_company.Type;
export const Stripeissuing_cardholder_requirements =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        disabled_reason: Schema.optionalKey(
          Schema.Union([
            Schema.Union([
              Schema.Literal("listed"),
              Schema.Literal("rejected.listed"),
              Schema.Literal("requirements.past_due"),
              Schema.Literal("under_review"),
            ]).annotate({
              description:
                "If `disabled_reason` is present, all cards will decline authorizations with `cardholder_verification_required` reason.",
            }),
            Schema.Null,
          ]),
        ),
        past_due: Schema.optionalKey(
          Schema.Union([
            Schema.Array(
              Schema.Union([
                Schema.Literal("company.tax_id"),
                Schema.Literal(
                  "individual.card_issuing.user_terms_acceptance.date",
                ),
                Schema.Literal(
                  "individual.card_issuing.user_terms_acceptance.ip",
                ),
                Schema.Literal("individual.dob.day"),
                Schema.Literal("individual.dob.month"),
                Schema.Literal("individual.dob.year"),
                Schema.Literal("individual.first_name"),
                Schema.Literal("individual.last_name"),
                Schema.Literal("individual.verification.document"),
              ]),
            ).annotate({
              description:
                "Array of fields that need to be collected in order to verify and re-enable the cardholder.",
            }),
            Schema.Null,
          ]),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripeissuing_cardholder_requirements",
      title: "IssuingCardholderRequirements",
      description: "",
    }),
  );
export type Stripeissuing_cardholder_requirements =
  typeof Stripeissuing_cardholder_requirements.Type;
export const Stripeissuing_cardholder_individual_dob =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        day: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description: "The day of birth, between 1 and 31.",
            }).check(Schema.isInt()),
            Schema.Null,
          ]),
        ),
        month: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description: "The month of birth, between 1 and 12.",
            }).check(Schema.isInt()),
            Schema.Null,
          ]),
        ),
        year: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description: "The four-digit year of birth.",
            }).check(Schema.isInt()),
            Schema.Null,
          ]),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripeissuing_cardholder_individual_dob",
      title: "IssuingCardholderIndividualDOB",
      description: "",
    }),
  );
export type Stripeissuing_cardholder_individual_dob =
  typeof Stripeissuing_cardholder_individual_dob.Type;
export const Stripeissuing_cardholder_spending_limit =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        amount: Schema.Number.annotate({
          description:
            "Maximum amount allowed to spend per interval. This amount is in the card's currency and in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal).",
        }).check(Schema.isInt()),
        categories: Schema.optionalKey(
          Schema.Union([
            Schema.Array(
              Schema.Union([
                Schema.Literal("ac_refrigeration_repair"),
                Schema.Literal("accounting_bookkeeping_services"),
                Schema.Literal("advertising_services"),
                Schema.Literal("agricultural_cooperative"),
                Schema.Literal("airlines_air_carriers"),
                Schema.Literal("airports_flying_fields"),
                Schema.Literal("ambulance_services"),
                Schema.Literal("amusement_parks_carnivals"),
                Schema.Literal("antique_reproductions"),
                Schema.Literal("antique_shops"),
                Schema.Literal("aquariums"),
                Schema.Literal("architectural_surveying_services"),
                Schema.Literal("art_dealers_and_galleries"),
                Schema.Literal("artists_supply_and_craft_shops"),
                Schema.Literal("auto_and_home_supply_stores"),
                Schema.Literal("auto_body_repair_shops"),
                Schema.Literal("auto_paint_shops"),
                Schema.Literal("auto_service_shops"),
                Schema.Literal("automated_cash_disburse"),
                Schema.Literal("automated_fuel_dispensers"),
                Schema.Literal("automobile_associations"),
                Schema.Literal("automotive_parts_and_accessories_stores"),
                Schema.Literal("automotive_tire_stores"),
                Schema.Literal("bail_and_bond_payments"),
                Schema.Literal("bakeries"),
                Schema.Literal("bands_orchestras"),
                Schema.Literal("barber_and_beauty_shops"),
                Schema.Literal("betting_casino_gambling"),
                Schema.Literal("bicycle_shops"),
                Schema.Literal("billiard_pool_establishments"),
                Schema.Literal("boat_dealers"),
                Schema.Literal("boat_rentals_and_leases"),
                Schema.Literal("book_stores"),
                Schema.Literal("books_periodicals_and_newspapers"),
                Schema.Literal("bowling_alleys"),
                Schema.Literal("bus_lines"),
                Schema.Literal("business_secretarial_schools"),
                Schema.Literal("buying_shopping_services"),
                Schema.Literal(
                  "cable_satellite_and_other_pay_television_and_radio",
                ),
                Schema.Literal("camera_and_photographic_supply_stores"),
                Schema.Literal("candy_nut_and_confectionery_stores"),
                Schema.Literal("car_and_truck_dealers_new_used"),
                Schema.Literal("car_and_truck_dealers_used_only"),
                Schema.Literal("car_rental_agencies"),
                Schema.Literal("car_washes"),
                Schema.Literal("carpentry_services"),
                Schema.Literal("carpet_upholstery_cleaning"),
                Schema.Literal("caterers"),
                Schema.Literal(
                  "charitable_and_social_service_organizations_fundraising",
                ),
                Schema.Literal("chemicals_and_allied_products"),
                Schema.Literal("child_care_services"),
                Schema.Literal("childrens_and_infants_wear_stores"),
                Schema.Literal("chiropodists_podiatrists"),
                Schema.Literal("chiropractors"),
                Schema.Literal("cigar_stores_and_stands"),
                Schema.Literal("civic_social_fraternal_associations"),
                Schema.Literal("cleaning_and_maintenance"),
                Schema.Literal("clothing_rental"),
                Schema.Literal("colleges_universities"),
                Schema.Literal("commercial_equipment"),
                Schema.Literal("commercial_footwear"),
                Schema.Literal("commercial_photography_art_and_graphics"),
                Schema.Literal("commuter_transport_and_ferries"),
                Schema.Literal("computer_network_services"),
                Schema.Literal("computer_programming"),
                Schema.Literal("computer_repair"),
                Schema.Literal("computer_software_stores"),
                Schema.Literal("computers_peripherals_and_software"),
                Schema.Literal("concrete_work_services"),
                Schema.Literal("construction_materials"),
                Schema.Literal("consulting_public_relations"),
                Schema.Literal("correspondence_schools"),
                Schema.Literal("cosmetic_stores"),
                Schema.Literal("counseling_services"),
                Schema.Literal("country_clubs"),
                Schema.Literal("courier_services"),
                Schema.Literal("court_costs"),
                Schema.Literal("credit_reporting_agencies"),
                Schema.Literal("cruise_lines"),
                Schema.Literal("dairy_products_stores"),
                Schema.Literal("dance_hall_studios_schools"),
                Schema.Literal("dating_escort_services"),
                Schema.Literal("dentists_orthodontists"),
                Schema.Literal("department_stores"),
                Schema.Literal("detective_agencies"),
                Schema.Literal("digital_goods_applications"),
                Schema.Literal("digital_goods_games"),
                Schema.Literal("digital_goods_large_volume"),
                Schema.Literal("digital_goods_media"),
                Schema.Literal("direct_marketing_catalog_merchant"),
                Schema.Literal(
                  "direct_marketing_combination_catalog_and_retail_merchant",
                ),
                Schema.Literal("direct_marketing_inbound_telemarketing"),
                Schema.Literal("direct_marketing_insurance_services"),
                Schema.Literal("direct_marketing_other"),
                Schema.Literal("direct_marketing_outbound_telemarketing"),
                Schema.Literal("direct_marketing_subscription"),
                Schema.Literal("direct_marketing_travel"),
                Schema.Literal("discount_stores"),
                Schema.Literal("doctors"),
                Schema.Literal("door_to_door_sales"),
                Schema.Literal("drapery_window_covering_and_upholstery_stores"),
                Schema.Literal("drinking_places"),
                Schema.Literal("drug_stores_and_pharmacies"),
                Schema.Literal(
                  "drugs_drug_proprietaries_and_druggist_sundries",
                ),
                Schema.Literal("dry_cleaners"),
                Schema.Literal("durable_goods"),
                Schema.Literal("duty_free_stores"),
                Schema.Literal("eating_places_restaurants"),
                Schema.Literal("educational_services"),
                Schema.Literal("electric_razor_stores"),
                Schema.Literal("electric_vehicle_charging"),
                Schema.Literal("electrical_parts_and_equipment"),
                Schema.Literal("electrical_services"),
                Schema.Literal("electronics_repair_shops"),
                Schema.Literal("electronics_stores"),
                Schema.Literal("elementary_secondary_schools"),
                Schema.Literal("emergency_services_gcas_visa_use_only"),
                Schema.Literal("employment_temp_agencies"),
                Schema.Literal("equipment_rental"),
                Schema.Literal("exterminating_services"),
                Schema.Literal("family_clothing_stores"),
                Schema.Literal("fast_food_restaurants"),
                Schema.Literal("financial_institutions"),
                Schema.Literal("fines_government_administrative_entities"),
                Schema.Literal(
                  "fireplace_fireplace_screens_and_accessories_stores",
                ),
                Schema.Literal("floor_covering_stores"),
                Schema.Literal("florists"),
                Schema.Literal("florists_supplies_nursery_stock_and_flowers"),
                Schema.Literal("freezer_and_locker_meat_provisioners"),
                Schema.Literal("fuel_dealers_non_automotive"),
                Schema.Literal("funeral_services_crematories"),
                Schema.Literal(
                  "furniture_home_furnishings_and_equipment_stores_except_appliances",
                ),
                Schema.Literal("furniture_repair_refinishing"),
                Schema.Literal("furriers_and_fur_shops"),
                Schema.Literal("general_services"),
                Schema.Literal("gift_card_novelty_and_souvenir_shops"),
                Schema.Literal("glass_paint_and_wallpaper_stores"),
                Schema.Literal("glassware_crystal_stores"),
                Schema.Literal("golf_courses_public"),
                Schema.Literal(
                  "government_licensed_horse_dog_racing_us_region_only",
                ),
                Schema.Literal(
                  "government_licensed_online_casions_online_gambling_us_region_only",
                ),
                Schema.Literal("government_owned_lotteries_non_us_region"),
                Schema.Literal("government_owned_lotteries_us_region_only"),
                Schema.Literal("government_services"),
                Schema.Literal("grocery_stores_supermarkets"),
                Schema.Literal("hardware_equipment_and_supplies"),
                Schema.Literal("hardware_stores"),
                Schema.Literal("health_and_beauty_spas"),
                Schema.Literal("hearing_aids_sales_and_supplies"),
                Schema.Literal("heating_plumbing_a_c"),
                Schema.Literal("hobby_toy_and_game_shops"),
                Schema.Literal("home_supply_warehouse_stores"),
                Schema.Literal("hospitals"),
                Schema.Literal("hotels_motels_and_resorts"),
                Schema.Literal("household_appliance_stores"),
                Schema.Literal("industrial_supplies"),
                Schema.Literal("information_retrieval_services"),
                Schema.Literal("insurance_default"),
                Schema.Literal("insurance_underwriting_premiums"),
                Schema.Literal("intra_company_purchases"),
                Schema.Literal(
                  "jewelry_stores_watches_clocks_and_silverware_stores",
                ),
                Schema.Literal("landscaping_services"),
                Schema.Literal("laundries"),
                Schema.Literal("laundry_cleaning_services"),
                Schema.Literal("legal_services_attorneys"),
                Schema.Literal("luggage_and_leather_goods_stores"),
                Schema.Literal("lumber_building_materials_stores"),
                Schema.Literal("manual_cash_disburse"),
                Schema.Literal("marinas_service_and_supplies"),
                Schema.Literal("marketplaces"),
                Schema.Literal("masonry_stonework_and_plaster"),
                Schema.Literal("massage_parlors"),
                Schema.Literal("medical_and_dental_labs"),
                Schema.Literal(
                  "medical_dental_ophthalmic_and_hospital_equipment_and_supplies",
                ),
                Schema.Literal("medical_services"),
                Schema.Literal("membership_organizations"),
                Schema.Literal("mens_and_boys_clothing_and_accessories_stores"),
                Schema.Literal("mens_womens_clothing_stores"),
                Schema.Literal("metal_service_centers"),
                Schema.Literal("miscellaneous"),
                Schema.Literal("miscellaneous_apparel_and_accessory_shops"),
                Schema.Literal("miscellaneous_auto_dealers"),
                Schema.Literal("miscellaneous_business_services"),
                Schema.Literal("miscellaneous_food_stores"),
                Schema.Literal("miscellaneous_general_merchandise"),
                Schema.Literal("miscellaneous_general_services"),
                Schema.Literal(
                  "miscellaneous_home_furnishing_specialty_stores",
                ),
                Schema.Literal("miscellaneous_publishing_and_printing"),
                Schema.Literal("miscellaneous_recreation_services"),
                Schema.Literal("miscellaneous_repair_shops"),
                Schema.Literal("miscellaneous_specialty_retail"),
                Schema.Literal("mobile_home_dealers"),
                Schema.Literal("motion_picture_theaters"),
                Schema.Literal("motor_freight_carriers_and_trucking"),
                Schema.Literal("motor_homes_dealers"),
                Schema.Literal("motor_vehicle_supplies_and_new_parts"),
                Schema.Literal("motorcycle_shops_and_dealers"),
                Schema.Literal("motorcycle_shops_dealers"),
                Schema.Literal(
                  "music_stores_musical_instruments_pianos_and_sheet_music",
                ),
                Schema.Literal("news_dealers_and_newsstands"),
                Schema.Literal("non_fi_money_orders"),
                Schema.Literal("non_fi_stored_value_card_purchase_load"),
                Schema.Literal("nondurable_goods"),
                Schema.Literal("nurseries_lawn_and_garden_supply_stores"),
                Schema.Literal("nursing_personal_care"),
                Schema.Literal("office_and_commercial_furniture"),
                Schema.Literal("opticians_eyeglasses"),
                Schema.Literal("optometrists_ophthalmologist"),
                Schema.Literal("orthopedic_goods_prosthetic_devices"),
                Schema.Literal("osteopaths"),
                Schema.Literal("package_stores_beer_wine_and_liquor"),
                Schema.Literal("paints_varnishes_and_supplies"),
                Schema.Literal("parking_lots_garages"),
                Schema.Literal("passenger_railways"),
                Schema.Literal("pawn_shops"),
                Schema.Literal("pet_shops_pet_food_and_supplies"),
                Schema.Literal("petroleum_and_petroleum_products"),
                Schema.Literal("photo_developing"),
                Schema.Literal(
                  "photographic_photocopy_microfilm_equipment_and_supplies",
                ),
                Schema.Literal("photographic_studios"),
                Schema.Literal("picture_video_production"),
                Schema.Literal("piece_goods_notions_and_other_dry_goods"),
                Schema.Literal("plumbing_heating_equipment_and_supplies"),
                Schema.Literal("political_organizations"),
                Schema.Literal("postal_services_government_only"),
                Schema.Literal(
                  "precious_stones_and_metals_watches_and_jewelry",
                ),
                Schema.Literal("professional_services"),
                Schema.Literal("public_warehousing_and_storage"),
                Schema.Literal("quick_copy_repro_and_blueprint"),
                Schema.Literal("railroads"),
                Schema.Literal("real_estate_agents_and_managers_rentals"),
                Schema.Literal("record_stores"),
                Schema.Literal("recreational_vehicle_rentals"),
                Schema.Literal("religious_goods_stores"),
                Schema.Literal("religious_organizations"),
                Schema.Literal("roofing_siding_sheet_metal"),
                Schema.Literal("secretarial_support_services"),
                Schema.Literal("security_brokers_dealers"),
                Schema.Literal("service_stations"),
                Schema.Literal(
                  "sewing_needlework_fabric_and_piece_goods_stores",
                ),
                Schema.Literal("shoe_repair_hat_cleaning"),
                Schema.Literal("shoe_stores"),
                Schema.Literal("small_appliance_repair"),
                Schema.Literal("snowmobile_dealers"),
                Schema.Literal("special_trade_services"),
                Schema.Literal("specialty_cleaning"),
                Schema.Literal("sporting_goods_stores"),
                Schema.Literal("sporting_recreation_camps"),
                Schema.Literal("sports_and_riding_apparel_stores"),
                Schema.Literal("sports_clubs_fields"),
                Schema.Literal("stamp_and_coin_stores"),
                Schema.Literal(
                  "stationary_office_supplies_printing_and_writing_paper",
                ),
                Schema.Literal(
                  "stationery_stores_office_and_school_supply_stores",
                ),
                Schema.Literal("swimming_pools_sales"),
                Schema.Literal("t_ui_travel_germany"),
                Schema.Literal("tailors_alterations"),
                Schema.Literal("tax_payments_government_agencies"),
                Schema.Literal("tax_preparation_services"),
                Schema.Literal("taxicabs_limousines"),
                Schema.Literal(
                  "telecommunication_equipment_and_telephone_sales",
                ),
                Schema.Literal("telecommunication_services"),
                Schema.Literal("telegraph_services"),
                Schema.Literal("tent_and_awning_shops"),
                Schema.Literal("testing_laboratories"),
                Schema.Literal("theatrical_ticket_agencies"),
                Schema.Literal("timeshares"),
                Schema.Literal("tire_retreading_and_repair"),
                Schema.Literal("tolls_bridge_fees"),
                Schema.Literal("tourist_attractions_and_exhibits"),
                Schema.Literal("towing_services"),
                Schema.Literal("trailer_parks_campgrounds"),
                Schema.Literal("transportation_services"),
                Schema.Literal("travel_agencies_tour_operators"),
                Schema.Literal("truck_stop_iteration"),
                Schema.Literal("truck_utility_trailer_rentals"),
                Schema.Literal("typesetting_plate_making_and_related_services"),
                Schema.Literal("typewriter_stores"),
                Schema.Literal(
                  "u_s_federal_government_agencies_or_departments",
                ),
                Schema.Literal("uniforms_commercial_clothing"),
                Schema.Literal("used_merchandise_and_secondhand_stores"),
                Schema.Literal("utilities"),
                Schema.Literal("variety_stores"),
                Schema.Literal("veterinary_services"),
                Schema.Literal("video_amusement_game_supplies"),
                Schema.Literal("video_game_arcades"),
                Schema.Literal("video_tape_rental_stores"),
                Schema.Literal("vocational_trade_schools"),
                Schema.Literal("watch_jewelry_repair"),
                Schema.Literal("welding_repair"),
                Schema.Literal("wholesale_clubs"),
                Schema.Literal("wig_and_toupee_stores"),
                Schema.Literal("wires_money_orders"),
                Schema.Literal("womens_accessory_and_specialty_shops"),
                Schema.Literal("womens_ready_to_wear_stores"),
                Schema.Literal("wrecking_and_salvage_yards"),
              ]),
            ).annotate({
              description:
                "Array of strings containing [categories](https://docs.stripe.com/api#issuing_authorization_object-merchant_data-category) this limit applies to. Omitting this field will apply the limit to all categories.",
            }),
            Schema.Null,
          ]),
        ),
        interval: Schema.Union([
          Schema.Literal("all_time"),
          Schema.Literal("daily"),
          Schema.Literal("monthly"),
          Schema.Literal("per_authorization"),
          Schema.Literal("weekly"),
          Schema.Literal("yearly"),
        ]).annotate({
          description: "Interval (or event) to which the amount applies.",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripeissuing_cardholder_spending_limit",
      title: "IssuingCardholderSpendingLimit",
      description: "",
    }),
  );
export type Stripeissuing_cardholder_spending_limit =
  typeof Stripeissuing_cardholder_spending_limit.Type;
export const Stripeissuing_cardholder_user_terms_acceptance =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        date: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description:
                "The Unix timestamp marking when the cardholder accepted the Authorized User Terms.",
              format: "unix-time",
            }).check(Schema.isInt()),
            Schema.Null,
          ]),
        ),
        ip: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The IP address from which the cardholder accepted the Authorized User Terms.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        user_agent: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The user agent of the browser from which the cardholder accepted the Authorized User Terms.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripeissuing_cardholder_user_terms_acceptance",
      title: "IssuingCardholderUserTermsAcceptance",
      description: "",
    }),
  );
export type Stripeissuing_cardholder_user_terms_acceptance =
  typeof Stripeissuing_cardholder_user_terms_acceptance.Type;
export const Stripeissuing_cardholder_address: Schema.Codec<Stripeissuing_cardholder_address> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeissuing_cardholder_address> =>
      Schema.StructWithRest(
        Schema.Struct({
          address: Stripeaddress,
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripeissuing_cardholder_address",
        title: "IssuingCardholderAddress",
        description: "",
      }),
  );
export type Stripeissuing_cardholder_address = {
  readonly address: Stripeaddress;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeissuing_cardholder_authorization_controls: Schema.Codec<Stripeissuing_cardholder_authorization_controls> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeissuing_cardholder_authorization_controls> =>
      Schema.StructWithRest(
        Schema.Struct({
          allowed_card_presences: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Schema.Union([
                  Schema.Literal("not_present"),
                  Schema.Literal("present"),
                ]),
              ).annotate({
                description:
                  "Array of card presence statuses from which authorizations will be allowed. Possible options are `present`, `not_present`. All other statuses will be blocked. Cannot be set with `blocked_card_presences`. Provide an empty value to unset this control.",
              }),
              Schema.Null,
            ]),
          ),
          allowed_categories: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Schema.Union([
                  Schema.Literal("ac_refrigeration_repair"),
                  Schema.Literal("accounting_bookkeeping_services"),
                  Schema.Literal("advertising_services"),
                  Schema.Literal("agricultural_cooperative"),
                  Schema.Literal("airlines_air_carriers"),
                  Schema.Literal("airports_flying_fields"),
                  Schema.Literal("ambulance_services"),
                  Schema.Literal("amusement_parks_carnivals"),
                  Schema.Literal("antique_reproductions"),
                  Schema.Literal("antique_shops"),
                  Schema.Literal("aquariums"),
                  Schema.Literal("architectural_surveying_services"),
                  Schema.Literal("art_dealers_and_galleries"),
                  Schema.Literal("artists_supply_and_craft_shops"),
                  Schema.Literal("auto_and_home_supply_stores"),
                  Schema.Literal("auto_body_repair_shops"),
                  Schema.Literal("auto_paint_shops"),
                  Schema.Literal("auto_service_shops"),
                  Schema.Literal("automated_cash_disburse"),
                  Schema.Literal("automated_fuel_dispensers"),
                  Schema.Literal("automobile_associations"),
                  Schema.Literal("automotive_parts_and_accessories_stores"),
                  Schema.Literal("automotive_tire_stores"),
                  Schema.Literal("bail_and_bond_payments"),
                  Schema.Literal("bakeries"),
                  Schema.Literal("bands_orchestras"),
                  Schema.Literal("barber_and_beauty_shops"),
                  Schema.Literal("betting_casino_gambling"),
                  Schema.Literal("bicycle_shops"),
                  Schema.Literal("billiard_pool_establishments"),
                  Schema.Literal("boat_dealers"),
                  Schema.Literal("boat_rentals_and_leases"),
                  Schema.Literal("book_stores"),
                  Schema.Literal("books_periodicals_and_newspapers"),
                  Schema.Literal("bowling_alleys"),
                  Schema.Literal("bus_lines"),
                  Schema.Literal("business_secretarial_schools"),
                  Schema.Literal("buying_shopping_services"),
                  Schema.Literal(
                    "cable_satellite_and_other_pay_television_and_radio",
                  ),
                  Schema.Literal("camera_and_photographic_supply_stores"),
                  Schema.Literal("candy_nut_and_confectionery_stores"),
                  Schema.Literal("car_and_truck_dealers_new_used"),
                  Schema.Literal("car_and_truck_dealers_used_only"),
                  Schema.Literal("car_rental_agencies"),
                  Schema.Literal("car_washes"),
                  Schema.Literal("carpentry_services"),
                  Schema.Literal("carpet_upholstery_cleaning"),
                  Schema.Literal("caterers"),
                  Schema.Literal(
                    "charitable_and_social_service_organizations_fundraising",
                  ),
                  Schema.Literal("chemicals_and_allied_products"),
                  Schema.Literal("child_care_services"),
                  Schema.Literal("childrens_and_infants_wear_stores"),
                  Schema.Literal("chiropodists_podiatrists"),
                  Schema.Literal("chiropractors"),
                  Schema.Literal("cigar_stores_and_stands"),
                  Schema.Literal("civic_social_fraternal_associations"),
                  Schema.Literal("cleaning_and_maintenance"),
                  Schema.Literal("clothing_rental"),
                  Schema.Literal("colleges_universities"),
                  Schema.Literal("commercial_equipment"),
                  Schema.Literal("commercial_footwear"),
                  Schema.Literal("commercial_photography_art_and_graphics"),
                  Schema.Literal("commuter_transport_and_ferries"),
                  Schema.Literal("computer_network_services"),
                  Schema.Literal("computer_programming"),
                  Schema.Literal("computer_repair"),
                  Schema.Literal("computer_software_stores"),
                  Schema.Literal("computers_peripherals_and_software"),
                  Schema.Literal("concrete_work_services"),
                  Schema.Literal("construction_materials"),
                  Schema.Literal("consulting_public_relations"),
                  Schema.Literal("correspondence_schools"),
                  Schema.Literal("cosmetic_stores"),
                  Schema.Literal("counseling_services"),
                  Schema.Literal("country_clubs"),
                  Schema.Literal("courier_services"),
                  Schema.Literal("court_costs"),
                  Schema.Literal("credit_reporting_agencies"),
                  Schema.Literal("cruise_lines"),
                  Schema.Literal("dairy_products_stores"),
                  Schema.Literal("dance_hall_studios_schools"),
                  Schema.Literal("dating_escort_services"),
                  Schema.Literal("dentists_orthodontists"),
                  Schema.Literal("department_stores"),
                  Schema.Literal("detective_agencies"),
                  Schema.Literal("digital_goods_applications"),
                  Schema.Literal("digital_goods_games"),
                  Schema.Literal("digital_goods_large_volume"),
                  Schema.Literal("digital_goods_media"),
                  Schema.Literal("direct_marketing_catalog_merchant"),
                  Schema.Literal(
                    "direct_marketing_combination_catalog_and_retail_merchant",
                  ),
                  Schema.Literal("direct_marketing_inbound_telemarketing"),
                  Schema.Literal("direct_marketing_insurance_services"),
                  Schema.Literal("direct_marketing_other"),
                  Schema.Literal("direct_marketing_outbound_telemarketing"),
                  Schema.Literal("direct_marketing_subscription"),
                  Schema.Literal("direct_marketing_travel"),
                  Schema.Literal("discount_stores"),
                  Schema.Literal("doctors"),
                  Schema.Literal("door_to_door_sales"),
                  Schema.Literal(
                    "drapery_window_covering_and_upholstery_stores",
                  ),
                  Schema.Literal("drinking_places"),
                  Schema.Literal("drug_stores_and_pharmacies"),
                  Schema.Literal(
                    "drugs_drug_proprietaries_and_druggist_sundries",
                  ),
                  Schema.Literal("dry_cleaners"),
                  Schema.Literal("durable_goods"),
                  Schema.Literal("duty_free_stores"),
                  Schema.Literal("eating_places_restaurants"),
                  Schema.Literal("educational_services"),
                  Schema.Literal("electric_razor_stores"),
                  Schema.Literal("electric_vehicle_charging"),
                  Schema.Literal("electrical_parts_and_equipment"),
                  Schema.Literal("electrical_services"),
                  Schema.Literal("electronics_repair_shops"),
                  Schema.Literal("electronics_stores"),
                  Schema.Literal("elementary_secondary_schools"),
                  Schema.Literal("emergency_services_gcas_visa_use_only"),
                  Schema.Literal("employment_temp_agencies"),
                  Schema.Literal("equipment_rental"),
                  Schema.Literal("exterminating_services"),
                  Schema.Literal("family_clothing_stores"),
                  Schema.Literal("fast_food_restaurants"),
                  Schema.Literal("financial_institutions"),
                  Schema.Literal("fines_government_administrative_entities"),
                  Schema.Literal(
                    "fireplace_fireplace_screens_and_accessories_stores",
                  ),
                  Schema.Literal("floor_covering_stores"),
                  Schema.Literal("florists"),
                  Schema.Literal("florists_supplies_nursery_stock_and_flowers"),
                  Schema.Literal("freezer_and_locker_meat_provisioners"),
                  Schema.Literal("fuel_dealers_non_automotive"),
                  Schema.Literal("funeral_services_crematories"),
                  Schema.Literal(
                    "furniture_home_furnishings_and_equipment_stores_except_appliances",
                  ),
                  Schema.Literal("furniture_repair_refinishing"),
                  Schema.Literal("furriers_and_fur_shops"),
                  Schema.Literal("general_services"),
                  Schema.Literal("gift_card_novelty_and_souvenir_shops"),
                  Schema.Literal("glass_paint_and_wallpaper_stores"),
                  Schema.Literal("glassware_crystal_stores"),
                  Schema.Literal("golf_courses_public"),
                  Schema.Literal(
                    "government_licensed_horse_dog_racing_us_region_only",
                  ),
                  Schema.Literal(
                    "government_licensed_online_casions_online_gambling_us_region_only",
                  ),
                  Schema.Literal("government_owned_lotteries_non_us_region"),
                  Schema.Literal("government_owned_lotteries_us_region_only"),
                  Schema.Literal("government_services"),
                  Schema.Literal("grocery_stores_supermarkets"),
                  Schema.Literal("hardware_equipment_and_supplies"),
                  Schema.Literal("hardware_stores"),
                  Schema.Literal("health_and_beauty_spas"),
                  Schema.Literal("hearing_aids_sales_and_supplies"),
                  Schema.Literal("heating_plumbing_a_c"),
                  Schema.Literal("hobby_toy_and_game_shops"),
                  Schema.Literal("home_supply_warehouse_stores"),
                  Schema.Literal("hospitals"),
                  Schema.Literal("hotels_motels_and_resorts"),
                  Schema.Literal("household_appliance_stores"),
                  Schema.Literal("industrial_supplies"),
                  Schema.Literal("information_retrieval_services"),
                  Schema.Literal("insurance_default"),
                  Schema.Literal("insurance_underwriting_premiums"),
                  Schema.Literal("intra_company_purchases"),
                  Schema.Literal(
                    "jewelry_stores_watches_clocks_and_silverware_stores",
                  ),
                  Schema.Literal("landscaping_services"),
                  Schema.Literal("laundries"),
                  Schema.Literal("laundry_cleaning_services"),
                  Schema.Literal("legal_services_attorneys"),
                  Schema.Literal("luggage_and_leather_goods_stores"),
                  Schema.Literal("lumber_building_materials_stores"),
                  Schema.Literal("manual_cash_disburse"),
                  Schema.Literal("marinas_service_and_supplies"),
                  Schema.Literal("marketplaces"),
                  Schema.Literal("masonry_stonework_and_plaster"),
                  Schema.Literal("massage_parlors"),
                  Schema.Literal("medical_and_dental_labs"),
                  Schema.Literal(
                    "medical_dental_ophthalmic_and_hospital_equipment_and_supplies",
                  ),
                  Schema.Literal("medical_services"),
                  Schema.Literal("membership_organizations"),
                  Schema.Literal(
                    "mens_and_boys_clothing_and_accessories_stores",
                  ),
                  Schema.Literal("mens_womens_clothing_stores"),
                  Schema.Literal("metal_service_centers"),
                  Schema.Literal("miscellaneous"),
                  Schema.Literal("miscellaneous_apparel_and_accessory_shops"),
                  Schema.Literal("miscellaneous_auto_dealers"),
                  Schema.Literal("miscellaneous_business_services"),
                  Schema.Literal("miscellaneous_food_stores"),
                  Schema.Literal("miscellaneous_general_merchandise"),
                  Schema.Literal("miscellaneous_general_services"),
                  Schema.Literal(
                    "miscellaneous_home_furnishing_specialty_stores",
                  ),
                  Schema.Literal("miscellaneous_publishing_and_printing"),
                  Schema.Literal("miscellaneous_recreation_services"),
                  Schema.Literal("miscellaneous_repair_shops"),
                  Schema.Literal("miscellaneous_specialty_retail"),
                  Schema.Literal("mobile_home_dealers"),
                  Schema.Literal("motion_picture_theaters"),
                  Schema.Literal("motor_freight_carriers_and_trucking"),
                  Schema.Literal("motor_homes_dealers"),
                  Schema.Literal("motor_vehicle_supplies_and_new_parts"),
                  Schema.Literal("motorcycle_shops_and_dealers"),
                  Schema.Literal("motorcycle_shops_dealers"),
                  Schema.Literal(
                    "music_stores_musical_instruments_pianos_and_sheet_music",
                  ),
                  Schema.Literal("news_dealers_and_newsstands"),
                  Schema.Literal("non_fi_money_orders"),
                  Schema.Literal("non_fi_stored_value_card_purchase_load"),
                  Schema.Literal("nondurable_goods"),
                  Schema.Literal("nurseries_lawn_and_garden_supply_stores"),
                  Schema.Literal("nursing_personal_care"),
                  Schema.Literal("office_and_commercial_furniture"),
                  Schema.Literal("opticians_eyeglasses"),
                  Schema.Literal("optometrists_ophthalmologist"),
                  Schema.Literal("orthopedic_goods_prosthetic_devices"),
                  Schema.Literal("osteopaths"),
                  Schema.Literal("package_stores_beer_wine_and_liquor"),
                  Schema.Literal("paints_varnishes_and_supplies"),
                  Schema.Literal("parking_lots_garages"),
                  Schema.Literal("passenger_railways"),
                  Schema.Literal("pawn_shops"),
                  Schema.Literal("pet_shops_pet_food_and_supplies"),
                  Schema.Literal("petroleum_and_petroleum_products"),
                  Schema.Literal("photo_developing"),
                  Schema.Literal(
                    "photographic_photocopy_microfilm_equipment_and_supplies",
                  ),
                  Schema.Literal("photographic_studios"),
                  Schema.Literal("picture_video_production"),
                  Schema.Literal("piece_goods_notions_and_other_dry_goods"),
                  Schema.Literal("plumbing_heating_equipment_and_supplies"),
                  Schema.Literal("political_organizations"),
                  Schema.Literal("postal_services_government_only"),
                  Schema.Literal(
                    "precious_stones_and_metals_watches_and_jewelry",
                  ),
                  Schema.Literal("professional_services"),
                  Schema.Literal("public_warehousing_and_storage"),
                  Schema.Literal("quick_copy_repro_and_blueprint"),
                  Schema.Literal("railroads"),
                  Schema.Literal("real_estate_agents_and_managers_rentals"),
                  Schema.Literal("record_stores"),
                  Schema.Literal("recreational_vehicle_rentals"),
                  Schema.Literal("religious_goods_stores"),
                  Schema.Literal("religious_organizations"),
                  Schema.Literal("roofing_siding_sheet_metal"),
                  Schema.Literal("secretarial_support_services"),
                  Schema.Literal("security_brokers_dealers"),
                  Schema.Literal("service_stations"),
                  Schema.Literal(
                    "sewing_needlework_fabric_and_piece_goods_stores",
                  ),
                  Schema.Literal("shoe_repair_hat_cleaning"),
                  Schema.Literal("shoe_stores"),
                  Schema.Literal("small_appliance_repair"),
                  Schema.Literal("snowmobile_dealers"),
                  Schema.Literal("special_trade_services"),
                  Schema.Literal("specialty_cleaning"),
                  Schema.Literal("sporting_goods_stores"),
                  Schema.Literal("sporting_recreation_camps"),
                  Schema.Literal("sports_and_riding_apparel_stores"),
                  Schema.Literal("sports_clubs_fields"),
                  Schema.Literal("stamp_and_coin_stores"),
                  Schema.Literal(
                    "stationary_office_supplies_printing_and_writing_paper",
                  ),
                  Schema.Literal(
                    "stationery_stores_office_and_school_supply_stores",
                  ),
                  Schema.Literal("swimming_pools_sales"),
                  Schema.Literal("t_ui_travel_germany"),
                  Schema.Literal("tailors_alterations"),
                  Schema.Literal("tax_payments_government_agencies"),
                  Schema.Literal("tax_preparation_services"),
                  Schema.Literal("taxicabs_limousines"),
                  Schema.Literal(
                    "telecommunication_equipment_and_telephone_sales",
                  ),
                  Schema.Literal("telecommunication_services"),
                  Schema.Literal("telegraph_services"),
                  Schema.Literal("tent_and_awning_shops"),
                  Schema.Literal("testing_laboratories"),
                  Schema.Literal("theatrical_ticket_agencies"),
                  Schema.Literal("timeshares"),
                  Schema.Literal("tire_retreading_and_repair"),
                  Schema.Literal("tolls_bridge_fees"),
                  Schema.Literal("tourist_attractions_and_exhibits"),
                  Schema.Literal("towing_services"),
                  Schema.Literal("trailer_parks_campgrounds"),
                  Schema.Literal("transportation_services"),
                  Schema.Literal("travel_agencies_tour_operators"),
                  Schema.Literal("truck_stop_iteration"),
                  Schema.Literal("truck_utility_trailer_rentals"),
                  Schema.Literal(
                    "typesetting_plate_making_and_related_services",
                  ),
                  Schema.Literal("typewriter_stores"),
                  Schema.Literal(
                    "u_s_federal_government_agencies_or_departments",
                  ),
                  Schema.Literal("uniforms_commercial_clothing"),
                  Schema.Literal("used_merchandise_and_secondhand_stores"),
                  Schema.Literal("utilities"),
                  Schema.Literal("variety_stores"),
                  Schema.Literal("veterinary_services"),
                  Schema.Literal("video_amusement_game_supplies"),
                  Schema.Literal("video_game_arcades"),
                  Schema.Literal("video_tape_rental_stores"),
                  Schema.Literal("vocational_trade_schools"),
                  Schema.Literal("watch_jewelry_repair"),
                  Schema.Literal("welding_repair"),
                  Schema.Literal("wholesale_clubs"),
                  Schema.Literal("wig_and_toupee_stores"),
                  Schema.Literal("wires_money_orders"),
                  Schema.Literal("womens_accessory_and_specialty_shops"),
                  Schema.Literal("womens_ready_to_wear_stores"),
                  Schema.Literal("wrecking_and_salvage_yards"),
                ]),
              ).annotate({
                description:
                  "Array of strings containing [categories](https://docs.stripe.com/api#issuing_authorization_object-merchant_data-category) of authorizations to allow. All other categories will be blocked. Cannot be set with `blocked_categories`.",
              }),
              Schema.Null,
            ]),
          ),
          allowed_merchant_countries: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Schema.String.check(Schema.isMaxCodePoints(5000)),
              ).annotate({
                description:
                  "Array of strings containing representing countries from which authorizations will be allowed. Authorizations from merchants in all other countries will be declined. Country codes should be ISO 3166 alpha-2 country codes (e.g. `US`). Cannot be set with `blocked_merchant_countries`. Provide an empty value to unset this control.",
              }),
              Schema.Null,
            ]),
          ),
          blocked_card_presences: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Schema.Union([
                  Schema.Literal("not_present"),
                  Schema.Literal("present"),
                ]),
              ).annotate({
                description:
                  "Array of card presence statuses from which authorizations will be declined. Possible options are `present`, `not_present`. Cannot be set with `allowed_card_presences`. Provide an empty value to unset this control.",
              }),
              Schema.Null,
            ]),
          ),
          blocked_categories: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Schema.Union([
                  Schema.Literal("ac_refrigeration_repair"),
                  Schema.Literal("accounting_bookkeeping_services"),
                  Schema.Literal("advertising_services"),
                  Schema.Literal("agricultural_cooperative"),
                  Schema.Literal("airlines_air_carriers"),
                  Schema.Literal("airports_flying_fields"),
                  Schema.Literal("ambulance_services"),
                  Schema.Literal("amusement_parks_carnivals"),
                  Schema.Literal("antique_reproductions"),
                  Schema.Literal("antique_shops"),
                  Schema.Literal("aquariums"),
                  Schema.Literal("architectural_surveying_services"),
                  Schema.Literal("art_dealers_and_galleries"),
                  Schema.Literal("artists_supply_and_craft_shops"),
                  Schema.Literal("auto_and_home_supply_stores"),
                  Schema.Literal("auto_body_repair_shops"),
                  Schema.Literal("auto_paint_shops"),
                  Schema.Literal("auto_service_shops"),
                  Schema.Literal("automated_cash_disburse"),
                  Schema.Literal("automated_fuel_dispensers"),
                  Schema.Literal("automobile_associations"),
                  Schema.Literal("automotive_parts_and_accessories_stores"),
                  Schema.Literal("automotive_tire_stores"),
                  Schema.Literal("bail_and_bond_payments"),
                  Schema.Literal("bakeries"),
                  Schema.Literal("bands_orchestras"),
                  Schema.Literal("barber_and_beauty_shops"),
                  Schema.Literal("betting_casino_gambling"),
                  Schema.Literal("bicycle_shops"),
                  Schema.Literal("billiard_pool_establishments"),
                  Schema.Literal("boat_dealers"),
                  Schema.Literal("boat_rentals_and_leases"),
                  Schema.Literal("book_stores"),
                  Schema.Literal("books_periodicals_and_newspapers"),
                  Schema.Literal("bowling_alleys"),
                  Schema.Literal("bus_lines"),
                  Schema.Literal("business_secretarial_schools"),
                  Schema.Literal("buying_shopping_services"),
                  Schema.Literal(
                    "cable_satellite_and_other_pay_television_and_radio",
                  ),
                  Schema.Literal("camera_and_photographic_supply_stores"),
                  Schema.Literal("candy_nut_and_confectionery_stores"),
                  Schema.Literal("car_and_truck_dealers_new_used"),
                  Schema.Literal("car_and_truck_dealers_used_only"),
                  Schema.Literal("car_rental_agencies"),
                  Schema.Literal("car_washes"),
                  Schema.Literal("carpentry_services"),
                  Schema.Literal("carpet_upholstery_cleaning"),
                  Schema.Literal("caterers"),
                  Schema.Literal(
                    "charitable_and_social_service_organizations_fundraising",
                  ),
                  Schema.Literal("chemicals_and_allied_products"),
                  Schema.Literal("child_care_services"),
                  Schema.Literal("childrens_and_infants_wear_stores"),
                  Schema.Literal("chiropodists_podiatrists"),
                  Schema.Literal("chiropractors"),
                  Schema.Literal("cigar_stores_and_stands"),
                  Schema.Literal("civic_social_fraternal_associations"),
                  Schema.Literal("cleaning_and_maintenance"),
                  Schema.Literal("clothing_rental"),
                  Schema.Literal("colleges_universities"),
                  Schema.Literal("commercial_equipment"),
                  Schema.Literal("commercial_footwear"),
                  Schema.Literal("commercial_photography_art_and_graphics"),
                  Schema.Literal("commuter_transport_and_ferries"),
                  Schema.Literal("computer_network_services"),
                  Schema.Literal("computer_programming"),
                  Schema.Literal("computer_repair"),
                  Schema.Literal("computer_software_stores"),
                  Schema.Literal("computers_peripherals_and_software"),
                  Schema.Literal("concrete_work_services"),
                  Schema.Literal("construction_materials"),
                  Schema.Literal("consulting_public_relations"),
                  Schema.Literal("correspondence_schools"),
                  Schema.Literal("cosmetic_stores"),
                  Schema.Literal("counseling_services"),
                  Schema.Literal("country_clubs"),
                  Schema.Literal("courier_services"),
                  Schema.Literal("court_costs"),
                  Schema.Literal("credit_reporting_agencies"),
                  Schema.Literal("cruise_lines"),
                  Schema.Literal("dairy_products_stores"),
                  Schema.Literal("dance_hall_studios_schools"),
                  Schema.Literal("dating_escort_services"),
                  Schema.Literal("dentists_orthodontists"),
                  Schema.Literal("department_stores"),
                  Schema.Literal("detective_agencies"),
                  Schema.Literal("digital_goods_applications"),
                  Schema.Literal("digital_goods_games"),
                  Schema.Literal("digital_goods_large_volume"),
                  Schema.Literal("digital_goods_media"),
                  Schema.Literal("direct_marketing_catalog_merchant"),
                  Schema.Literal(
                    "direct_marketing_combination_catalog_and_retail_merchant",
                  ),
                  Schema.Literal("direct_marketing_inbound_telemarketing"),
                  Schema.Literal("direct_marketing_insurance_services"),
                  Schema.Literal("direct_marketing_other"),
                  Schema.Literal("direct_marketing_outbound_telemarketing"),
                  Schema.Literal("direct_marketing_subscription"),
                  Schema.Literal("direct_marketing_travel"),
                  Schema.Literal("discount_stores"),
                  Schema.Literal("doctors"),
                  Schema.Literal("door_to_door_sales"),
                  Schema.Literal(
                    "drapery_window_covering_and_upholstery_stores",
                  ),
                  Schema.Literal("drinking_places"),
                  Schema.Literal("drug_stores_and_pharmacies"),
                  Schema.Literal(
                    "drugs_drug_proprietaries_and_druggist_sundries",
                  ),
                  Schema.Literal("dry_cleaners"),
                  Schema.Literal("durable_goods"),
                  Schema.Literal("duty_free_stores"),
                  Schema.Literal("eating_places_restaurants"),
                  Schema.Literal("educational_services"),
                  Schema.Literal("electric_razor_stores"),
                  Schema.Literal("electric_vehicle_charging"),
                  Schema.Literal("electrical_parts_and_equipment"),
                  Schema.Literal("electrical_services"),
                  Schema.Literal("electronics_repair_shops"),
                  Schema.Literal("electronics_stores"),
                  Schema.Literal("elementary_secondary_schools"),
                  Schema.Literal("emergency_services_gcas_visa_use_only"),
                  Schema.Literal("employment_temp_agencies"),
                  Schema.Literal("equipment_rental"),
                  Schema.Literal("exterminating_services"),
                  Schema.Literal("family_clothing_stores"),
                  Schema.Literal("fast_food_restaurants"),
                  Schema.Literal("financial_institutions"),
                  Schema.Literal("fines_government_administrative_entities"),
                  Schema.Literal(
                    "fireplace_fireplace_screens_and_accessories_stores",
                  ),
                  Schema.Literal("floor_covering_stores"),
                  Schema.Literal("florists"),
                  Schema.Literal("florists_supplies_nursery_stock_and_flowers"),
                  Schema.Literal("freezer_and_locker_meat_provisioners"),
                  Schema.Literal("fuel_dealers_non_automotive"),
                  Schema.Literal("funeral_services_crematories"),
                  Schema.Literal(
                    "furniture_home_furnishings_and_equipment_stores_except_appliances",
                  ),
                  Schema.Literal("furniture_repair_refinishing"),
                  Schema.Literal("furriers_and_fur_shops"),
                  Schema.Literal("general_services"),
                  Schema.Literal("gift_card_novelty_and_souvenir_shops"),
                  Schema.Literal("glass_paint_and_wallpaper_stores"),
                  Schema.Literal("glassware_crystal_stores"),
                  Schema.Literal("golf_courses_public"),
                  Schema.Literal(
                    "government_licensed_horse_dog_racing_us_region_only",
                  ),
                  Schema.Literal(
                    "government_licensed_online_casions_online_gambling_us_region_only",
                  ),
                  Schema.Literal("government_owned_lotteries_non_us_region"),
                  Schema.Literal("government_owned_lotteries_us_region_only"),
                  Schema.Literal("government_services"),
                  Schema.Literal("grocery_stores_supermarkets"),
                  Schema.Literal("hardware_equipment_and_supplies"),
                  Schema.Literal("hardware_stores"),
                  Schema.Literal("health_and_beauty_spas"),
                  Schema.Literal("hearing_aids_sales_and_supplies"),
                  Schema.Literal("heating_plumbing_a_c"),
                  Schema.Literal("hobby_toy_and_game_shops"),
                  Schema.Literal("home_supply_warehouse_stores"),
                  Schema.Literal("hospitals"),
                  Schema.Literal("hotels_motels_and_resorts"),
                  Schema.Literal("household_appliance_stores"),
                  Schema.Literal("industrial_supplies"),
                  Schema.Literal("information_retrieval_services"),
                  Schema.Literal("insurance_default"),
                  Schema.Literal("insurance_underwriting_premiums"),
                  Schema.Literal("intra_company_purchases"),
                  Schema.Literal(
                    "jewelry_stores_watches_clocks_and_silverware_stores",
                  ),
                  Schema.Literal("landscaping_services"),
                  Schema.Literal("laundries"),
                  Schema.Literal("laundry_cleaning_services"),
                  Schema.Literal("legal_services_attorneys"),
                  Schema.Literal("luggage_and_leather_goods_stores"),
                  Schema.Literal("lumber_building_materials_stores"),
                  Schema.Literal("manual_cash_disburse"),
                  Schema.Literal("marinas_service_and_supplies"),
                  Schema.Literal("marketplaces"),
                  Schema.Literal("masonry_stonework_and_plaster"),
                  Schema.Literal("massage_parlors"),
                  Schema.Literal("medical_and_dental_labs"),
                  Schema.Literal(
                    "medical_dental_ophthalmic_and_hospital_equipment_and_supplies",
                  ),
                  Schema.Literal("medical_services"),
                  Schema.Literal("membership_organizations"),
                  Schema.Literal(
                    "mens_and_boys_clothing_and_accessories_stores",
                  ),
                  Schema.Literal("mens_womens_clothing_stores"),
                  Schema.Literal("metal_service_centers"),
                  Schema.Literal("miscellaneous"),
                  Schema.Literal("miscellaneous_apparel_and_accessory_shops"),
                  Schema.Literal("miscellaneous_auto_dealers"),
                  Schema.Literal("miscellaneous_business_services"),
                  Schema.Literal("miscellaneous_food_stores"),
                  Schema.Literal("miscellaneous_general_merchandise"),
                  Schema.Literal("miscellaneous_general_services"),
                  Schema.Literal(
                    "miscellaneous_home_furnishing_specialty_stores",
                  ),
                  Schema.Literal("miscellaneous_publishing_and_printing"),
                  Schema.Literal("miscellaneous_recreation_services"),
                  Schema.Literal("miscellaneous_repair_shops"),
                  Schema.Literal("miscellaneous_specialty_retail"),
                  Schema.Literal("mobile_home_dealers"),
                  Schema.Literal("motion_picture_theaters"),
                  Schema.Literal("motor_freight_carriers_and_trucking"),
                  Schema.Literal("motor_homes_dealers"),
                  Schema.Literal("motor_vehicle_supplies_and_new_parts"),
                  Schema.Literal("motorcycle_shops_and_dealers"),
                  Schema.Literal("motorcycle_shops_dealers"),
                  Schema.Literal(
                    "music_stores_musical_instruments_pianos_and_sheet_music",
                  ),
                  Schema.Literal("news_dealers_and_newsstands"),
                  Schema.Literal("non_fi_money_orders"),
                  Schema.Literal("non_fi_stored_value_card_purchase_load"),
                  Schema.Literal("nondurable_goods"),
                  Schema.Literal("nurseries_lawn_and_garden_supply_stores"),
                  Schema.Literal("nursing_personal_care"),
                  Schema.Literal("office_and_commercial_furniture"),
                  Schema.Literal("opticians_eyeglasses"),
                  Schema.Literal("optometrists_ophthalmologist"),
                  Schema.Literal("orthopedic_goods_prosthetic_devices"),
                  Schema.Literal("osteopaths"),
                  Schema.Literal("package_stores_beer_wine_and_liquor"),
                  Schema.Literal("paints_varnishes_and_supplies"),
                  Schema.Literal("parking_lots_garages"),
                  Schema.Literal("passenger_railways"),
                  Schema.Literal("pawn_shops"),
                  Schema.Literal("pet_shops_pet_food_and_supplies"),
                  Schema.Literal("petroleum_and_petroleum_products"),
                  Schema.Literal("photo_developing"),
                  Schema.Literal(
                    "photographic_photocopy_microfilm_equipment_and_supplies",
                  ),
                  Schema.Literal("photographic_studios"),
                  Schema.Literal("picture_video_production"),
                  Schema.Literal("piece_goods_notions_and_other_dry_goods"),
                  Schema.Literal("plumbing_heating_equipment_and_supplies"),
                  Schema.Literal("political_organizations"),
                  Schema.Literal("postal_services_government_only"),
                  Schema.Literal(
                    "precious_stones_and_metals_watches_and_jewelry",
                  ),
                  Schema.Literal("professional_services"),
                  Schema.Literal("public_warehousing_and_storage"),
                  Schema.Literal("quick_copy_repro_and_blueprint"),
                  Schema.Literal("railroads"),
                  Schema.Literal("real_estate_agents_and_managers_rentals"),
                  Schema.Literal("record_stores"),
                  Schema.Literal("recreational_vehicle_rentals"),
                  Schema.Literal("religious_goods_stores"),
                  Schema.Literal("religious_organizations"),
                  Schema.Literal("roofing_siding_sheet_metal"),
                  Schema.Literal("secretarial_support_services"),
                  Schema.Literal("security_brokers_dealers"),
                  Schema.Literal("service_stations"),
                  Schema.Literal(
                    "sewing_needlework_fabric_and_piece_goods_stores",
                  ),
                  Schema.Literal("shoe_repair_hat_cleaning"),
                  Schema.Literal("shoe_stores"),
                  Schema.Literal("small_appliance_repair"),
                  Schema.Literal("snowmobile_dealers"),
                  Schema.Literal("special_trade_services"),
                  Schema.Literal("specialty_cleaning"),
                  Schema.Literal("sporting_goods_stores"),
                  Schema.Literal("sporting_recreation_camps"),
                  Schema.Literal("sports_and_riding_apparel_stores"),
                  Schema.Literal("sports_clubs_fields"),
                  Schema.Literal("stamp_and_coin_stores"),
                  Schema.Literal(
                    "stationary_office_supplies_printing_and_writing_paper",
                  ),
                  Schema.Literal(
                    "stationery_stores_office_and_school_supply_stores",
                  ),
                  Schema.Literal("swimming_pools_sales"),
                  Schema.Literal("t_ui_travel_germany"),
                  Schema.Literal("tailors_alterations"),
                  Schema.Literal("tax_payments_government_agencies"),
                  Schema.Literal("tax_preparation_services"),
                  Schema.Literal("taxicabs_limousines"),
                  Schema.Literal(
                    "telecommunication_equipment_and_telephone_sales",
                  ),
                  Schema.Literal("telecommunication_services"),
                  Schema.Literal("telegraph_services"),
                  Schema.Literal("tent_and_awning_shops"),
                  Schema.Literal("testing_laboratories"),
                  Schema.Literal("theatrical_ticket_agencies"),
                  Schema.Literal("timeshares"),
                  Schema.Literal("tire_retreading_and_repair"),
                  Schema.Literal("tolls_bridge_fees"),
                  Schema.Literal("tourist_attractions_and_exhibits"),
                  Schema.Literal("towing_services"),
                  Schema.Literal("trailer_parks_campgrounds"),
                  Schema.Literal("transportation_services"),
                  Schema.Literal("travel_agencies_tour_operators"),
                  Schema.Literal("truck_stop_iteration"),
                  Schema.Literal("truck_utility_trailer_rentals"),
                  Schema.Literal(
                    "typesetting_plate_making_and_related_services",
                  ),
                  Schema.Literal("typewriter_stores"),
                  Schema.Literal(
                    "u_s_federal_government_agencies_or_departments",
                  ),
                  Schema.Literal("uniforms_commercial_clothing"),
                  Schema.Literal("used_merchandise_and_secondhand_stores"),
                  Schema.Literal("utilities"),
                  Schema.Literal("variety_stores"),
                  Schema.Literal("veterinary_services"),
                  Schema.Literal("video_amusement_game_supplies"),
                  Schema.Literal("video_game_arcades"),
                  Schema.Literal("video_tape_rental_stores"),
                  Schema.Literal("vocational_trade_schools"),
                  Schema.Literal("watch_jewelry_repair"),
                  Schema.Literal("welding_repair"),
                  Schema.Literal("wholesale_clubs"),
                  Schema.Literal("wig_and_toupee_stores"),
                  Schema.Literal("wires_money_orders"),
                  Schema.Literal("womens_accessory_and_specialty_shops"),
                  Schema.Literal("womens_ready_to_wear_stores"),
                  Schema.Literal("wrecking_and_salvage_yards"),
                ]),
              ).annotate({
                description:
                  "Array of strings containing [categories](https://docs.stripe.com/api#issuing_authorization_object-merchant_data-category) of authorizations to decline. All other categories will be allowed. Cannot be set with `allowed_categories`.",
              }),
              Schema.Null,
            ]),
          ),
          blocked_merchant_countries: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Schema.String.check(Schema.isMaxCodePoints(5000)),
              ).annotate({
                description:
                  "Array of strings containing representing countries from which authorizations will be declined. Country codes should be ISO 3166 alpha-2 country codes (e.g. `US`). Cannot be set with `allowed_merchant_countries`. Provide an empty value to unset this control.",
              }),
              Schema.Null,
            ]),
          ),
          spending_limits: Schema.optionalKey(
            Schema.Union([
              Schema.Array(Stripeissuing_cardholder_spending_limit).annotate({
                description:
                  "Limit spending with amount-based rules that apply across this cardholder's cards.",
              }),
              Schema.Null,
            ]),
          ),
          spending_limits_currency: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Currency of the amounts within `spending_limits`.",
                format: "currency",
              }),
              Schema.Null,
            ]),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripeissuing_cardholder_authorization_controls",
        title: "IssuingCardholderAuthorizationControls",
        description: "",
      }),
  );
export type Stripeissuing_cardholder_authorization_controls = {
  readonly allowed_card_presences?:
    | ReadonlyArray<"not_present" | "present">
    | typeof Schema.Null.Type;
  readonly allowed_categories?:
    | ReadonlyArray<
        | "ac_refrigeration_repair"
        | "accounting_bookkeeping_services"
        | "advertising_services"
        | "agricultural_cooperative"
        | "airlines_air_carriers"
        | "airports_flying_fields"
        | "ambulance_services"
        | "amusement_parks_carnivals"
        | "antique_reproductions"
        | "antique_shops"
        | "aquariums"
        | "architectural_surveying_services"
        | "art_dealers_and_galleries"
        | "artists_supply_and_craft_shops"
        | "auto_and_home_supply_stores"
        | "auto_body_repair_shops"
        | "auto_paint_shops"
        | "auto_service_shops"
        | "automated_cash_disburse"
        | "automated_fuel_dispensers"
        | "automobile_associations"
        | "automotive_parts_and_accessories_stores"
        | "automotive_tire_stores"
        | "bail_and_bond_payments"
        | "bakeries"
        | "bands_orchestras"
        | "barber_and_beauty_shops"
        | "betting_casino_gambling"
        | "bicycle_shops"
        | "billiard_pool_establishments"
        | "boat_dealers"
        | "boat_rentals_and_leases"
        | "book_stores"
        | "books_periodicals_and_newspapers"
        | "bowling_alleys"
        | "bus_lines"
        | "business_secretarial_schools"
        | "buying_shopping_services"
        | "cable_satellite_and_other_pay_television_and_radio"
        | "camera_and_photographic_supply_stores"
        | "candy_nut_and_confectionery_stores"
        | "car_and_truck_dealers_new_used"
        | "car_and_truck_dealers_used_only"
        | "car_rental_agencies"
        | "car_washes"
        | "carpentry_services"
        | "carpet_upholstery_cleaning"
        | "caterers"
        | "charitable_and_social_service_organizations_fundraising"
        | "chemicals_and_allied_products"
        | "child_care_services"
        | "childrens_and_infants_wear_stores"
        | "chiropodists_podiatrists"
        | "chiropractors"
        | "cigar_stores_and_stands"
        | "civic_social_fraternal_associations"
        | "cleaning_and_maintenance"
        | "clothing_rental"
        | "colleges_universities"
        | "commercial_equipment"
        | "commercial_footwear"
        | "commercial_photography_art_and_graphics"
        | "commuter_transport_and_ferries"
        | "computer_network_services"
        | "computer_programming"
        | "computer_repair"
        | "computer_software_stores"
        | "computers_peripherals_and_software"
        | "concrete_work_services"
        | "construction_materials"
        | "consulting_public_relations"
        | "correspondence_schools"
        | "cosmetic_stores"
        | "counseling_services"
        | "country_clubs"
        | "courier_services"
        | "court_costs"
        | "credit_reporting_agencies"
        | "cruise_lines"
        | "dairy_products_stores"
        | "dance_hall_studios_schools"
        | "dating_escort_services"
        | "dentists_orthodontists"
        | "department_stores"
        | "detective_agencies"
        | "digital_goods_applications"
        | "digital_goods_games"
        | "digital_goods_large_volume"
        | "digital_goods_media"
        | "direct_marketing_catalog_merchant"
        | "direct_marketing_combination_catalog_and_retail_merchant"
        | "direct_marketing_inbound_telemarketing"
        | "direct_marketing_insurance_services"
        | "direct_marketing_other"
        | "direct_marketing_outbound_telemarketing"
        | "direct_marketing_subscription"
        | "direct_marketing_travel"
        | "discount_stores"
        | "doctors"
        | "door_to_door_sales"
        | "drapery_window_covering_and_upholstery_stores"
        | "drinking_places"
        | "drug_stores_and_pharmacies"
        | "drugs_drug_proprietaries_and_druggist_sundries"
        | "dry_cleaners"
        | "durable_goods"
        | "duty_free_stores"
        | "eating_places_restaurants"
        | "educational_services"
        | "electric_razor_stores"
        | "electric_vehicle_charging"
        | "electrical_parts_and_equipment"
        | "electrical_services"
        | "electronics_repair_shops"
        | "electronics_stores"
        | "elementary_secondary_schools"
        | "emergency_services_gcas_visa_use_only"
        | "employment_temp_agencies"
        | "equipment_rental"
        | "exterminating_services"
        | "family_clothing_stores"
        | "fast_food_restaurants"
        | "financial_institutions"
        | "fines_government_administrative_entities"
        | "fireplace_fireplace_screens_and_accessories_stores"
        | "floor_covering_stores"
        | "florists"
        | "florists_supplies_nursery_stock_and_flowers"
        | "freezer_and_locker_meat_provisioners"
        | "fuel_dealers_non_automotive"
        | "funeral_services_crematories"
        | "furniture_home_furnishings_and_equipment_stores_except_appliances"
        | "furniture_repair_refinishing"
        | "furriers_and_fur_shops"
        | "general_services"
        | "gift_card_novelty_and_souvenir_shops"
        | "glass_paint_and_wallpaper_stores"
        | "glassware_crystal_stores"
        | "golf_courses_public"
        | "government_licensed_horse_dog_racing_us_region_only"
        | "government_licensed_online_casions_online_gambling_us_region_only"
        | "government_owned_lotteries_non_us_region"
        | "government_owned_lotteries_us_region_only"
        | "government_services"
        | "grocery_stores_supermarkets"
        | "hardware_equipment_and_supplies"
        | "hardware_stores"
        | "health_and_beauty_spas"
        | "hearing_aids_sales_and_supplies"
        | "heating_plumbing_a_c"
        | "hobby_toy_and_game_shops"
        | "home_supply_warehouse_stores"
        | "hospitals"
        | "hotels_motels_and_resorts"
        | "household_appliance_stores"
        | "industrial_supplies"
        | "information_retrieval_services"
        | "insurance_default"
        | "insurance_underwriting_premiums"
        | "intra_company_purchases"
        | "jewelry_stores_watches_clocks_and_silverware_stores"
        | "landscaping_services"
        | "laundries"
        | "laundry_cleaning_services"
        | "legal_services_attorneys"
        | "luggage_and_leather_goods_stores"
        | "lumber_building_materials_stores"
        | "manual_cash_disburse"
        | "marinas_service_and_supplies"
        | "marketplaces"
        | "masonry_stonework_and_plaster"
        | "massage_parlors"
        | "medical_and_dental_labs"
        | "medical_dental_ophthalmic_and_hospital_equipment_and_supplies"
        | "medical_services"
        | "membership_organizations"
        | "mens_and_boys_clothing_and_accessories_stores"
        | "mens_womens_clothing_stores"
        | "metal_service_centers"
        | "miscellaneous"
        | "miscellaneous_apparel_and_accessory_shops"
        | "miscellaneous_auto_dealers"
        | "miscellaneous_business_services"
        | "miscellaneous_food_stores"
        | "miscellaneous_general_merchandise"
        | "miscellaneous_general_services"
        | "miscellaneous_home_furnishing_specialty_stores"
        | "miscellaneous_publishing_and_printing"
        | "miscellaneous_recreation_services"
        | "miscellaneous_repair_shops"
        | "miscellaneous_specialty_retail"
        | "mobile_home_dealers"
        | "motion_picture_theaters"
        | "motor_freight_carriers_and_trucking"
        | "motor_homes_dealers"
        | "motor_vehicle_supplies_and_new_parts"
        | "motorcycle_shops_and_dealers"
        | "motorcycle_shops_dealers"
        | "music_stores_musical_instruments_pianos_and_sheet_music"
        | "news_dealers_and_newsstands"
        | "non_fi_money_orders"
        | "non_fi_stored_value_card_purchase_load"
        | "nondurable_goods"
        | "nurseries_lawn_and_garden_supply_stores"
        | "nursing_personal_care"
        | "office_and_commercial_furniture"
        | "opticians_eyeglasses"
        | "optometrists_ophthalmologist"
        | "orthopedic_goods_prosthetic_devices"
        | "osteopaths"
        | "package_stores_beer_wine_and_liquor"
        | "paints_varnishes_and_supplies"
        | "parking_lots_garages"
        | "passenger_railways"
        | "pawn_shops"
        | "pet_shops_pet_food_and_supplies"
        | "petroleum_and_petroleum_products"
        | "photo_developing"
        | "photographic_photocopy_microfilm_equipment_and_supplies"
        | "photographic_studios"
        | "picture_video_production"
        | "piece_goods_notions_and_other_dry_goods"
        | "plumbing_heating_equipment_and_supplies"
        | "political_organizations"
        | "postal_services_government_only"
        | "precious_stones_and_metals_watches_and_jewelry"
        | "professional_services"
        | "public_warehousing_and_storage"
        | "quick_copy_repro_and_blueprint"
        | "railroads"
        | "real_estate_agents_and_managers_rentals"
        | "record_stores"
        | "recreational_vehicle_rentals"
        | "religious_goods_stores"
        | "religious_organizations"
        | "roofing_siding_sheet_metal"
        | "secretarial_support_services"
        | "security_brokers_dealers"
        | "service_stations"
        | "sewing_needlework_fabric_and_piece_goods_stores"
        | "shoe_repair_hat_cleaning"
        | "shoe_stores"
        | "small_appliance_repair"
        | "snowmobile_dealers"
        | "special_trade_services"
        | "specialty_cleaning"
        | "sporting_goods_stores"
        | "sporting_recreation_camps"
        | "sports_and_riding_apparel_stores"
        | "sports_clubs_fields"
        | "stamp_and_coin_stores"
        | "stationary_office_supplies_printing_and_writing_paper"
        | "stationery_stores_office_and_school_supply_stores"
        | "swimming_pools_sales"
        | "t_ui_travel_germany"
        | "tailors_alterations"
        | "tax_payments_government_agencies"
        | "tax_preparation_services"
        | "taxicabs_limousines"
        | "telecommunication_equipment_and_telephone_sales"
        | "telecommunication_services"
        | "telegraph_services"
        | "tent_and_awning_shops"
        | "testing_laboratories"
        | "theatrical_ticket_agencies"
        | "timeshares"
        | "tire_retreading_and_repair"
        | "tolls_bridge_fees"
        | "tourist_attractions_and_exhibits"
        | "towing_services"
        | "trailer_parks_campgrounds"
        | "transportation_services"
        | "travel_agencies_tour_operators"
        | "truck_stop_iteration"
        | "truck_utility_trailer_rentals"
        | "typesetting_plate_making_and_related_services"
        | "typewriter_stores"
        | "u_s_federal_government_agencies_or_departments"
        | "uniforms_commercial_clothing"
        | "used_merchandise_and_secondhand_stores"
        | "utilities"
        | "variety_stores"
        | "veterinary_services"
        | "video_amusement_game_supplies"
        | "video_game_arcades"
        | "video_tape_rental_stores"
        | "vocational_trade_schools"
        | "watch_jewelry_repair"
        | "welding_repair"
        | "wholesale_clubs"
        | "wig_and_toupee_stores"
        | "wires_money_orders"
        | "womens_accessory_and_specialty_shops"
        | "womens_ready_to_wear_stores"
        | "wrecking_and_salvage_yards"
      >
    | typeof Schema.Null.Type;
  readonly allowed_merchant_countries?:
    | ReadonlyArray<typeof Schema.String.Type>
    | typeof Schema.Null.Type;
  readonly blocked_card_presences?:
    | ReadonlyArray<"not_present" | "present">
    | typeof Schema.Null.Type;
  readonly blocked_categories?:
    | ReadonlyArray<
        | "ac_refrigeration_repair"
        | "accounting_bookkeeping_services"
        | "advertising_services"
        | "agricultural_cooperative"
        | "airlines_air_carriers"
        | "airports_flying_fields"
        | "ambulance_services"
        | "amusement_parks_carnivals"
        | "antique_reproductions"
        | "antique_shops"
        | "aquariums"
        | "architectural_surveying_services"
        | "art_dealers_and_galleries"
        | "artists_supply_and_craft_shops"
        | "auto_and_home_supply_stores"
        | "auto_body_repair_shops"
        | "auto_paint_shops"
        | "auto_service_shops"
        | "automated_cash_disburse"
        | "automated_fuel_dispensers"
        | "automobile_associations"
        | "automotive_parts_and_accessories_stores"
        | "automotive_tire_stores"
        | "bail_and_bond_payments"
        | "bakeries"
        | "bands_orchestras"
        | "barber_and_beauty_shops"
        | "betting_casino_gambling"
        | "bicycle_shops"
        | "billiard_pool_establishments"
        | "boat_dealers"
        | "boat_rentals_and_leases"
        | "book_stores"
        | "books_periodicals_and_newspapers"
        | "bowling_alleys"
        | "bus_lines"
        | "business_secretarial_schools"
        | "buying_shopping_services"
        | "cable_satellite_and_other_pay_television_and_radio"
        | "camera_and_photographic_supply_stores"
        | "candy_nut_and_confectionery_stores"
        | "car_and_truck_dealers_new_used"
        | "car_and_truck_dealers_used_only"
        | "car_rental_agencies"
        | "car_washes"
        | "carpentry_services"
        | "carpet_upholstery_cleaning"
        | "caterers"
        | "charitable_and_social_service_organizations_fundraising"
        | "chemicals_and_allied_products"
        | "child_care_services"
        | "childrens_and_infants_wear_stores"
        | "chiropodists_podiatrists"
        | "chiropractors"
        | "cigar_stores_and_stands"
        | "civic_social_fraternal_associations"
        | "cleaning_and_maintenance"
        | "clothing_rental"
        | "colleges_universities"
        | "commercial_equipment"
        | "commercial_footwear"
        | "commercial_photography_art_and_graphics"
        | "commuter_transport_and_ferries"
        | "computer_network_services"
        | "computer_programming"
        | "computer_repair"
        | "computer_software_stores"
        | "computers_peripherals_and_software"
        | "concrete_work_services"
        | "construction_materials"
        | "consulting_public_relations"
        | "correspondence_schools"
        | "cosmetic_stores"
        | "counseling_services"
        | "country_clubs"
        | "courier_services"
        | "court_costs"
        | "credit_reporting_agencies"
        | "cruise_lines"
        | "dairy_products_stores"
        | "dance_hall_studios_schools"
        | "dating_escort_services"
        | "dentists_orthodontists"
        | "department_stores"
        | "detective_agencies"
        | "digital_goods_applications"
        | "digital_goods_games"
        | "digital_goods_large_volume"
        | "digital_goods_media"
        | "direct_marketing_catalog_merchant"
        | "direct_marketing_combination_catalog_and_retail_merchant"
        | "direct_marketing_inbound_telemarketing"
        | "direct_marketing_insurance_services"
        | "direct_marketing_other"
        | "direct_marketing_outbound_telemarketing"
        | "direct_marketing_subscription"
        | "direct_marketing_travel"
        | "discount_stores"
        | "doctors"
        | "door_to_door_sales"
        | "drapery_window_covering_and_upholstery_stores"
        | "drinking_places"
        | "drug_stores_and_pharmacies"
        | "drugs_drug_proprietaries_and_druggist_sundries"
        | "dry_cleaners"
        | "durable_goods"
        | "duty_free_stores"
        | "eating_places_restaurants"
        | "educational_services"
        | "electric_razor_stores"
        | "electric_vehicle_charging"
        | "electrical_parts_and_equipment"
        | "electrical_services"
        | "electronics_repair_shops"
        | "electronics_stores"
        | "elementary_secondary_schools"
        | "emergency_services_gcas_visa_use_only"
        | "employment_temp_agencies"
        | "equipment_rental"
        | "exterminating_services"
        | "family_clothing_stores"
        | "fast_food_restaurants"
        | "financial_institutions"
        | "fines_government_administrative_entities"
        | "fireplace_fireplace_screens_and_accessories_stores"
        | "floor_covering_stores"
        | "florists"
        | "florists_supplies_nursery_stock_and_flowers"
        | "freezer_and_locker_meat_provisioners"
        | "fuel_dealers_non_automotive"
        | "funeral_services_crematories"
        | "furniture_home_furnishings_and_equipment_stores_except_appliances"
        | "furniture_repair_refinishing"
        | "furriers_and_fur_shops"
        | "general_services"
        | "gift_card_novelty_and_souvenir_shops"
        | "glass_paint_and_wallpaper_stores"
        | "glassware_crystal_stores"
        | "golf_courses_public"
        | "government_licensed_horse_dog_racing_us_region_only"
        | "government_licensed_online_casions_online_gambling_us_region_only"
        | "government_owned_lotteries_non_us_region"
        | "government_owned_lotteries_us_region_only"
        | "government_services"
        | "grocery_stores_supermarkets"
        | "hardware_equipment_and_supplies"
        | "hardware_stores"
        | "health_and_beauty_spas"
        | "hearing_aids_sales_and_supplies"
        | "heating_plumbing_a_c"
        | "hobby_toy_and_game_shops"
        | "home_supply_warehouse_stores"
        | "hospitals"
        | "hotels_motels_and_resorts"
        | "household_appliance_stores"
        | "industrial_supplies"
        | "information_retrieval_services"
        | "insurance_default"
        | "insurance_underwriting_premiums"
        | "intra_company_purchases"
        | "jewelry_stores_watches_clocks_and_silverware_stores"
        | "landscaping_services"
        | "laundries"
        | "laundry_cleaning_services"
        | "legal_services_attorneys"
        | "luggage_and_leather_goods_stores"
        | "lumber_building_materials_stores"
        | "manual_cash_disburse"
        | "marinas_service_and_supplies"
        | "marketplaces"
        | "masonry_stonework_and_plaster"
        | "massage_parlors"
        | "medical_and_dental_labs"
        | "medical_dental_ophthalmic_and_hospital_equipment_and_supplies"
        | "medical_services"
        | "membership_organizations"
        | "mens_and_boys_clothing_and_accessories_stores"
        | "mens_womens_clothing_stores"
        | "metal_service_centers"
        | "miscellaneous"
        | "miscellaneous_apparel_and_accessory_shops"
        | "miscellaneous_auto_dealers"
        | "miscellaneous_business_services"
        | "miscellaneous_food_stores"
        | "miscellaneous_general_merchandise"
        | "miscellaneous_general_services"
        | "miscellaneous_home_furnishing_specialty_stores"
        | "miscellaneous_publishing_and_printing"
        | "miscellaneous_recreation_services"
        | "miscellaneous_repair_shops"
        | "miscellaneous_specialty_retail"
        | "mobile_home_dealers"
        | "motion_picture_theaters"
        | "motor_freight_carriers_and_trucking"
        | "motor_homes_dealers"
        | "motor_vehicle_supplies_and_new_parts"
        | "motorcycle_shops_and_dealers"
        | "motorcycle_shops_dealers"
        | "music_stores_musical_instruments_pianos_and_sheet_music"
        | "news_dealers_and_newsstands"
        | "non_fi_money_orders"
        | "non_fi_stored_value_card_purchase_load"
        | "nondurable_goods"
        | "nurseries_lawn_and_garden_supply_stores"
        | "nursing_personal_care"
        | "office_and_commercial_furniture"
        | "opticians_eyeglasses"
        | "optometrists_ophthalmologist"
        | "orthopedic_goods_prosthetic_devices"
        | "osteopaths"
        | "package_stores_beer_wine_and_liquor"
        | "paints_varnishes_and_supplies"
        | "parking_lots_garages"
        | "passenger_railways"
        | "pawn_shops"
        | "pet_shops_pet_food_and_supplies"
        | "petroleum_and_petroleum_products"
        | "photo_developing"
        | "photographic_photocopy_microfilm_equipment_and_supplies"
        | "photographic_studios"
        | "picture_video_production"
        | "piece_goods_notions_and_other_dry_goods"
        | "plumbing_heating_equipment_and_supplies"
        | "political_organizations"
        | "postal_services_government_only"
        | "precious_stones_and_metals_watches_and_jewelry"
        | "professional_services"
        | "public_warehousing_and_storage"
        | "quick_copy_repro_and_blueprint"
        | "railroads"
        | "real_estate_agents_and_managers_rentals"
        | "record_stores"
        | "recreational_vehicle_rentals"
        | "religious_goods_stores"
        | "religious_organizations"
        | "roofing_siding_sheet_metal"
        | "secretarial_support_services"
        | "security_brokers_dealers"
        | "service_stations"
        | "sewing_needlework_fabric_and_piece_goods_stores"
        | "shoe_repair_hat_cleaning"
        | "shoe_stores"
        | "small_appliance_repair"
        | "snowmobile_dealers"
        | "special_trade_services"
        | "specialty_cleaning"
        | "sporting_goods_stores"
        | "sporting_recreation_camps"
        | "sports_and_riding_apparel_stores"
        | "sports_clubs_fields"
        | "stamp_and_coin_stores"
        | "stationary_office_supplies_printing_and_writing_paper"
        | "stationery_stores_office_and_school_supply_stores"
        | "swimming_pools_sales"
        | "t_ui_travel_germany"
        | "tailors_alterations"
        | "tax_payments_government_agencies"
        | "tax_preparation_services"
        | "taxicabs_limousines"
        | "telecommunication_equipment_and_telephone_sales"
        | "telecommunication_services"
        | "telegraph_services"
        | "tent_and_awning_shops"
        | "testing_laboratories"
        | "theatrical_ticket_agencies"
        | "timeshares"
        | "tire_retreading_and_repair"
        | "tolls_bridge_fees"
        | "tourist_attractions_and_exhibits"
        | "towing_services"
        | "trailer_parks_campgrounds"
        | "transportation_services"
        | "travel_agencies_tour_operators"
        | "truck_stop_iteration"
        | "truck_utility_trailer_rentals"
        | "typesetting_plate_making_and_related_services"
        | "typewriter_stores"
        | "u_s_federal_government_agencies_or_departments"
        | "uniforms_commercial_clothing"
        | "used_merchandise_and_secondhand_stores"
        | "utilities"
        | "variety_stores"
        | "veterinary_services"
        | "video_amusement_game_supplies"
        | "video_game_arcades"
        | "video_tape_rental_stores"
        | "vocational_trade_schools"
        | "watch_jewelry_repair"
        | "welding_repair"
        | "wholesale_clubs"
        | "wig_and_toupee_stores"
        | "wires_money_orders"
        | "womens_accessory_and_specialty_shops"
        | "womens_ready_to_wear_stores"
        | "wrecking_and_salvage_yards"
      >
    | typeof Schema.Null.Type;
  readonly blocked_merchant_countries?:
    | ReadonlyArray<typeof Schema.String.Type>
    | typeof Schema.Null.Type;
  readonly spending_limits?:
    | ReadonlyArray<Stripeissuing_cardholder_spending_limit>
    | typeof Schema.Null.Type;
  readonly spending_limits_currency?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeissuing_cardholder_card_issuing: Schema.Codec<Stripeissuing_cardholder_card_issuing> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeissuing_cardholder_card_issuing> =>
      Schema.StructWithRest(
        Schema.Struct({
          user_terms_acceptance: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripeissuing_cardholder_user_terms_acceptance,
              ]).annotate({
                description:
                  "Information about cardholder acceptance of Celtic [Authorized User Terms](https://docs.stripe.com/issuing/compliance-us#issuing-terms). Required for cards backed by a Celtic program.",
              }),
              Schema.Null,
            ]),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripeissuing_cardholder_card_issuing",
        title: "IssuingCardholderCardIssuing",
        description: "",
      }),
  );
export type Stripeissuing_cardholder_card_issuing = {
  readonly user_terms_acceptance?:
    | Stripeissuing_cardholder_user_terms_acceptance
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeissuing_cardholder_id_document: Schema.Codec<Stripeissuing_cardholder_id_document> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeissuing_cardholder_id_document> =>
      Schema.StructWithRest(
        Schema.Struct({
          back: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Stripefile,
              ]).annotate({
                description:
                  "The back of a document returned by a [file upload](https://docs.stripe.com/api#create_file) with a `purpose` value of `identity_document`.",
              }),
              Schema.Null,
            ]),
          ),
          front: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Stripefile,
              ]).annotate({
                description:
                  "The front of a document returned by a [file upload](https://docs.stripe.com/api#create_file) with a `purpose` value of `identity_document`.",
              }),
              Schema.Null,
            ]),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripeissuing_cardholder_id_document",
        title: "IssuingCardholderIdDocument",
        description: "",
      }),
  );
export type Stripeissuing_cardholder_id_document = {
  readonly back?:
    | (typeof Schema.String.Type | Stripefile)
    | typeof Schema.Null.Type;
  readonly front?:
    | (typeof Schema.String.Type | Stripefile)
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeissuing_cardholder_verification: Schema.Codec<Stripeissuing_cardholder_verification> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeissuing_cardholder_verification> =>
      Schema.StructWithRest(
        Schema.Struct({
          document: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripeissuing_cardholder_id_document]).annotate({
                description:
                  "An identifying document, either a passport or local ID card.",
              }),
              Schema.Null,
            ]),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripeissuing_cardholder_verification",
        title: "IssuingCardholderVerification",
        description: "",
      }),
  );
export type Stripeissuing_cardholder_verification = {
  readonly document?:
    | Stripeissuing_cardholder_id_document
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeissuing_cardholder_individual: Schema.Codec<Stripeissuing_cardholder_individual> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeissuing_cardholder_individual> =>
      Schema.StructWithRest(
        Schema.Struct({
          card_issuing: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripeissuing_cardholder_card_issuing]).annotate({
                description:
                  "Information related to the card_issuing program for this cardholder.",
              }),
              Schema.Null,
            ]),
          ),
          dob: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripeissuing_cardholder_individual_dob]).annotate({
                description: "The date of birth of this cardholder.",
              }),
              Schema.Null,
            ]),
          ),
          first_name: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The first name of this cardholder. Required before activating Cards. This field cannot contain any numbers, special characters (except periods, commas, hyphens, spaces and apostrophes) or non-latin letters.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          last_name: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The last name of this cardholder. Required before activating Cards. This field cannot contain any numbers, special characters (except periods, commas, hyphens, spaces and apostrophes) or non-latin letters.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          verification: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripeissuing_cardholder_verification]).annotate({
                description:
                  "Government-issued ID document for this cardholder.",
              }),
              Schema.Null,
            ]),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripeissuing_cardholder_individual",
        title: "IssuingCardholderIndividual",
        description: "",
      }),
  );
export type Stripeissuing_cardholder_individual = {
  readonly card_issuing?:
    | Stripeissuing_cardholder_card_issuing
    | typeof Schema.Null.Type;
  readonly dob?:
    | Stripeissuing_cardholder_individual_dob
    | typeof Schema.Null.Type;
  readonly first_name?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly last_name?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly verification?:
    | Stripeissuing_cardholder_verification
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeissuing_cardholder: Schema.Codec<Stripeissuing_cardholder> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeissuing_cardholder> =>
      Schema.StructWithRest(
        Schema.Struct({
          billing: Stripeissuing_cardholder_address,
          company: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripeissuing_cardholder_company]).annotate({
                description:
                  "Additional information about a `company` cardholder.",
              }),
              Schema.Null,
            ]),
          ),
          created: Schema.Number.annotate({
            description:
              "Time at which the object was created. Measured in seconds since the Unix epoch.",
            format: "unix-time",
          }).check(Schema.isInt()),
          email: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "The cardholder's email address.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          id: Schema.String.annotate({
            description: "Unique identifier for the object.",
          }).check(Schema.isMaxCodePoints(5000)),
          individual: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripeissuing_cardholder_individual]).annotate({
                description:
                  "Additional information about an `individual` cardholder.",
              }),
              Schema.Null,
            ]),
          ),
          livemode: Schema.Boolean.annotate({
            description:
              "If the object exists in live mode, the value is `true`. Otherwise, the value is `false`, including for objects in a sandbox.",
          }),
          metadata: Schema.Record(
            Schema.String,
            Schema.String.check(Schema.isMaxCodePoints(500)),
          ).annotate({
            description:
              "Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.",
          }),
          name: Schema.String.annotate({
            description:
              "The cardholder's name. This will be printed on cards issued to them.",
          }).check(Schema.isMaxCodePoints(5000)),
          object: Schema.Literal("issuing.cardholder").annotate({
            description:
              "String representing the object's type. Objects of the same type share the same value.",
          }),
          phone_number: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The cardholder's phone number. This is required for all cardholders who will be creating EU cards. See the [3D Secure documentation](https://docs.stripe.com/issuing/3d-secure#when-is-3d-secure-applied) for more details.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          preferred_locales: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Schema.Union([
                  Schema.Literal("de"),
                  Schema.Literal("en"),
                  Schema.Literal("es"),
                  Schema.Literal("fr"),
                  Schema.Literal("it"),
                ]),
              ).annotate({
                description:
                  "The cardholder\u2019s preferred locales (languages), ordered by preference. Locales can be `de`, `en`, `es`, `fr`, or `it`.\n This changes the language of the [3D Secure flow](https://docs.stripe.com/issuing/3d-secure) and one-time password messages sent to the cardholder.",
              }),
              Schema.Null,
            ]),
          ),
          requirements: Stripeissuing_cardholder_requirements,
          spending_controls: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripeissuing_cardholder_authorization_controls,
              ]).annotate({
                description:
                  "Rules that control spending across this cardholder's cards. Refer to our [documentation](https://docs.stripe.com/issuing/controls/spending-controls) for more details.",
              }),
              Schema.Null,
            ]),
          ),
          status: Schema.Union([
            Schema.Literal("active"),
            Schema.Literal("blocked"),
            Schema.Literal("inactive"),
          ]).annotate({
            description:
              "Specifies whether to permit authorizations on this cardholder's cards.",
          }),
          type: Schema.Union([
            Schema.Literal("company"),
            Schema.Literal("individual"),
          ]).annotate({
            description:
              "One of `individual` or `company`. See [Choose a cardholder type](https://docs.stripe.com/issuing/other/choose-cardholder) for more details.",
          }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripeissuing.cardholder",
        title: "Cardholder",
        description:
          "An Issuing `Cardholder` object represents an individual or business entity who is [issued](https://docs.stripe.com/issuing) cards.\n\nRelated guide: [How to create a cardholder](https://docs.stripe.com/issuing/cards/virtual/issue-cards#create-cardholder)",
      }),
  );
export type Stripeissuing_cardholder = {
  readonly billing: Stripeissuing_cardholder_address;
  readonly company?: Stripeissuing_cardholder_company | typeof Schema.Null.Type;
  readonly created: typeof Schema.Number.Type;
  readonly email?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly id: typeof Schema.String.Type;
  readonly individual?:
    | Stripeissuing_cardholder_individual
    | typeof Schema.Null.Type;
  readonly livemode: typeof Schema.Boolean.Type;
  readonly metadata: Readonly<
    Record<typeof Schema.String.Type, typeof Schema.String.Type>
  >;
  readonly name: typeof Schema.String.Type;
  readonly object: "issuing.cardholder";
  readonly phone_number?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly preferred_locales?:
    | ReadonlyArray<"de" | "en" | "es" | "fr" | "it">
    | typeof Schema.Null.Type;
  readonly requirements: Stripeissuing_cardholder_requirements;
  readonly spending_controls?:
    | Stripeissuing_cardholder_authorization_controls
    | typeof Schema.Null.Type;
  readonly status: "active" | "blocked" | "inactive";
  readonly type: "company" | "individual";
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
