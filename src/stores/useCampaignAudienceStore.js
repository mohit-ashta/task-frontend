import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { buildFieldMappings, parseCsv } from '../utils/csvParser';

import { DEFAULT_LOOKALIKE_LISTS } from '../constants/lookalike';

const initialState = {
  importMethod: null,
  linkedinUrl: '',
  linkedinValidation: 'idle',
  linkedinError: '',
  csvFileName: '',
  csvMappings: [],
  csvUnmapped: [],
  csvUploaded: false,
  unmappedSearch: '',
  lookalikeModalOpen: false,
  lookalikeLists: [],
  lookalikeModalSelection: null,
  selectedLookalikeId: null,
  lookalikeComplete: false,
  webhookUrl: '',
  webhookValidation: 'idle',
  currentWizardStep: 'audience',
  campaignName: 'Tech Founder',
  sendingWindow: 'USA Outreach Time',
  activeDays: ['MON', 'TUE', 'WED', 'THU'],
  timeRange: '11:30 AM - 04:00 PM',
  timezone: 'USA Timezone',
  aiAutoMessage: false,
  aiAutoHandle: false,
  aiFollowups: 2,
  zapierEnabled: true,
  zapierEvents: {
    responseReceived: true,
    inviteSent: false,
    invitationAccepted: false,
    invitationWithdrawn: false,
    followupSent: false,
  },
  campaignLaunched: false,
  launchedCampaigns: [],
  importSectionOpen: true,
  linkedinSectionOpen: true,
  csvSectionOpen: true,
  mapSectionOpen: true,
};

export const useCampaignAudienceStore = create(
  persist(
    (set, get) => ({
      ...initialState,

      setImportMethod: (method) => {
        const { importMethod: current } = get();

        if (current === method) {
          if (method === 'lookalike') {
            set({ lookalikeModalOpen: true });
          }
          return;
        }

        set({
          importMethod: method,
          linkedinValidation: 'idle',
          linkedinError: '',
          lookalikeModalOpen: method === 'lookalike',
        });
      },

      setLinkedinUrl: (url) =>
        set({
          linkedinUrl: url,
          linkedinValidation: 'idle',
          linkedinError: '',
        }),

      validateLinkedinUrl: async () => {
        const { linkedinUrl } = get();

        if (!linkedinUrl.trim()) {
          set({ linkedinValidation: 'invalid', linkedinError: 'Please paste a URL' });
          return false;
        }

        set({ linkedinValidation: 'valid', linkedinError: '' });
        return true;
      },

      openLookalikeModal: () => set({ lookalikeModalOpen: true }),
      closeLookalikeModal: () => set({ lookalikeModalOpen: false, lookalikeModalSelection: null }),

      createLookalikeLists: () =>
        set({
          lookalikeLists: DEFAULT_LOOKALIKE_LISTS,
        }),

      setLookalikeModalSelection: (id) => set({ lookalikeModalSelection: id }),

      confirmLookalikeSelection: () => {
        const { lookalikeModalSelection, lookalikeLists } = get();
        if (!lookalikeModalSelection) return false;

        const selectedList = lookalikeLists.find((list) => list.id === lookalikeModalSelection);

        set({
          selectedLookalikeId: lookalikeModalSelection,
          lookalikeComplete: true,
          lookalikeModalOpen: false,
          lookalikeModalSelection: null,
          importMethod: 'lookalike',
          campaignName: selectedList?.name ?? get().campaignName,
        });

        return true;
      },

      clearLookalikeSelection: () =>
        set({
          selectedLookalikeId: null,
          lookalikeComplete: false,
          lookalikeLists: [],
        }),

      setWebhookUrl: (url) =>
        set({
          webhookUrl: url,
          webhookValidation: 'idle',
        }),

      validateWebhookUrl: () => {
        const { webhookUrl } = get();

        if (!webhookUrl.trim()) {
          set({ webhookValidation: 'invalid' });
          return false;
        }

        set({ webhookValidation: 'valid' });
        return true;
      },

      processCsvFile: async (file) => {
        if (!file) return false;

        const isCsv =
          file.type === 'text/csv' ||
          file.type === 'application/vnd.ms-excel' ||
          file.name.toLowerCase().endsWith('.csv');

        if (!isCsv) {
          throw new Error('Please upload a valid CSV file');
        }

        const text = await file.text();
        const { headers, columnCounts } = parseCsv(text);
        const { mappings, unmappedColumns } = buildFieldMappings(headers, columnCounts);

        set({
          csvFileName: file.name,
          csvMappings: mappings,
          csvUnmapped: unmappedColumns,
          csvUploaded: true,
          importMethod: 'csv',
        });

        return true;
      },

      clearCsvData: () =>
        set({
          csvFileName: '',
          csvMappings: [],
          csvUnmapped: [],
          csvUploaded: false,
        }),

      setUnmappedSearch: (value) => set({ unmappedSearch: value }),

      clearAllMatched: () => {
        const { csvMappings, csvUnmapped } = get();
        const released = csvMappings
          .filter((mapping) => mapping.csvColumn)
          .map((mapping) => ({
            name: mapping.csvColumn,
            count: mapping.count,
          }));

        const clearedMappings = csvMappings.map((mapping) => ({
          ...mapping,
          csvColumn: null,
          count: 0,
        }));

        set({
          csvMappings: clearedMappings,
          csvUnmapped: [...csvUnmapped, ...released],
        });
      },

      setWizardStep: (step) => set({ currentWizardStep: step }),

      setCampaignName: (name) => set({ campaignName: name }),
      setSendingWindow: (value) => set({ sendingWindow: value }),
      toggleDay: (day) =>
        set((state) => ({
          activeDays: state.activeDays.includes(day)
            ? state.activeDays.filter((item) => item !== day)
            : [...state.activeDays, day],
        })),
      setAiAutoMessage: (value) => set({ aiAutoMessage: value }),
      setAiAutoHandle: (value) => set({ aiAutoHandle: value }),
      setAiFollowups: (value) => set({ aiFollowups: value }),
      setZapierEnabled: (value) => set({ zapierEnabled: value }),
      toggleZapierEvent: (key) =>
        set((state) => ({
          zapierEvents: {
            ...state.zapierEvents,
            [key]: !state.zapierEvents[key],
          },
        })),

      launchCampaign: () => {
        const { campaignName, launchedCampaigns } = get();
        const name = campaignName?.trim() || 'Tech Founder';
        const alreadyListed = launchedCampaigns.some((campaign) => campaign.name === name);

        set({
          campaignLaunched: true,
          launchedCampaigns: alreadyListed
            ? launchedCampaigns
            : [
                {
                  id: `launched-${Date.now()}`,
                  name,
                  createdOn: new Date().toLocaleDateString('en-GB', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                  }),
                  crm: { synced: true, time: 'Just now' },
                  invites: { count: 0, percent: '0% Accepted' },
                  reply: { count: 0, percent: '0% Received' },
                  email: { count: 0, percent: '0% Mail Opened' },
                  status: 'Running',
                  dailyLimit: '40 invites/day',
                },
                ...launchedCampaigns,
              ],
        });
      },

      resetWizard: () =>
        set({
          ...initialState,
          lookalikeLists: get().lookalikeLists,
          launchedCampaigns: get().launchedCampaigns,
        }),

      toggleSection: (section) =>
        set((state) => ({
          [`${section}SectionOpen`]: !state[`${section}SectionOpen`],
        })),

      resetAudience: () => set(initialState),
    }),
    {
      name: 'campaign-audience-storage',
      version: 4,
      migrate: (persistedState, version) => {
        let state = persistedState;

        if (version < 3) {
          state = {
            ...state,
            campaignName: state.campaignName ?? 'Tech Founder',
            sendingWindow: state.sendingWindow ?? 'USA Outreach Time',
            activeDays: state.activeDays ?? ['MON', 'TUE', 'WED', 'THU'],
            timeRange: state.timeRange ?? '11:30 AM - 04:00 PM',
            timezone: state.timezone ?? 'USA Timezone',
            aiAutoMessage: state.aiAutoMessage ?? false,
            aiAutoHandle: state.aiAutoHandle ?? false,
            aiFollowups: state.aiFollowups ?? 2,
            zapierEnabled: state.zapierEnabled ?? true,
            zapierEvents: state.zapierEvents ?? {
              responseReceived: true,
              inviteSent: false,
              invitationAccepted: false,
              invitationWithdrawn: false,
              followupSent: false,
            },
            campaignLaunched: state.campaignLaunched ?? false,
            lookalikeModalOpen: false,
            lookalikeModalSelection: null,
          };
        }

        if (version < 4) {
          state = {
            ...state,
            launchedCampaigns: state.launchedCampaigns ?? [],
          };
        }

        return state;
      },
      partialize: (state) => ({
        importMethod: state.importMethod,
        linkedinUrl: state.linkedinUrl,
        linkedinValidation: state.linkedinValidation,
        linkedinError: state.linkedinError,
        csvFileName: state.csvFileName,
        csvMappings: state.csvMappings,
        csvUnmapped: state.csvUnmapped,
        csvUploaded: state.csvUploaded,
        unmappedSearch: state.unmappedSearch,
        lookalikeLists: state.lookalikeLists,
        selectedLookalikeId: state.selectedLookalikeId,
        lookalikeComplete: state.lookalikeComplete,
        webhookUrl: state.webhookUrl,
        webhookValidation: state.webhookValidation,
        currentWizardStep: state.currentWizardStep,
        campaignName: state.campaignName,
        sendingWindow: state.sendingWindow,
        activeDays: state.activeDays,
        timeRange: state.timeRange,
        timezone: state.timezone,
        aiAutoMessage: state.aiAutoMessage,
        aiAutoHandle: state.aiAutoHandle,
        aiFollowups: state.aiFollowups,
        zapierEnabled: state.zapierEnabled,
        zapierEvents: state.zapierEvents,
        campaignLaunched: state.campaignLaunched,
        launchedCampaigns: state.launchedCampaigns,
        importSectionOpen: state.importSectionOpen,
        linkedinSectionOpen: state.linkedinSectionOpen,
        csvSectionOpen: state.csvSectionOpen,
        mapSectionOpen: state.mapSectionOpen,
      }),
    },
  ),
);
