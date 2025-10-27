<template>
  <q-page>
    <div class="text-h6 text-white">All Apps</div>
    <div class="row">
      <div
        class="col-3 cursor-pointer"
        v-for="system in GET_SYSTEMS"
        :key="system.id"
      >
        <router-link :to="{ name: 'sample' }" style="text-decoration: none">
          <q-card class="bg-orange">
            <q-card-section>
              <div class="text-h4 text-center">
                {{ system.name }}
              </div>
              <div class="text-subtitle1 text-center">
                {{ system.description }}
              </div>
            </q-card-section>
          </q-card>
        </router-link>
      </div>
    </div>
    <div>
      <q-card style="width: 350px">

      </q-card>
    </div>
    <div>
      <q-toggle v-model="permissions" val="22" label="Read" />
      <q-toggle v-model="permissions" val="33" label="Create" />
      <q-toggle v-model="permissions" val="44" label="Update" />
      <q-toggle v-model="permissions" val="55" label="Delete" />
    </div>
    <div>
      {{ permissions }}
    </div>
  </q-page>
</template>

<script>
import { mapGetters } from "vuex";

export default {
  name: "Index",
  computed: {
    ...mapGetters({
      GET_SYSTEMS: "Core/Authenticate/GET_SYSTEMS",
    }),
  },
  data() {
    return {
      permissions: [],
      triggers: {
        isLoading: false,
      },
    };
  },
  methods: {},
};
</script>

<style scoped></style>
