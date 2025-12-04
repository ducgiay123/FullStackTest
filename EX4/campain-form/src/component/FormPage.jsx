import { useForm, useFieldArray, Controller } from "react-hook-form";
import {
  Page,
  Layout,
  Card,
  TextField,
  FormLayout,
  Text,
  BlockStack,
  Box,
  Grid,
  Select,
  Button,
  InlineStack,
  DataTable,
} from "@shopify/polaris";
import { DeleteIcon, PlusIcon } from "@shopify/polaris-icons";

export default function CampaignPage() {
  const {
    control,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      campaignName: "",
      title: "",
      description: "",
      options: [
        {
          title: "Single",
          subtitle: "Standard price",
          label: "",
          quantity: "1",
          discountType: "None",
          amount: "",
        },
      ],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "options",
  });

  const watchedValues = watch();

  const onSubmit = async (data) => {
    try {
      const response = await fetch(
        "https://ducgiayhandsome.com/api/campaigns",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        }
      );

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      const result = await response.json();
      alert("Campaign Saved! Check console for data.");
      console.log(result);
    } catch (error) {
      console.error("Error saving campaign:", error);
      alert("Failed to save campaign. Check console for details.");
    }
  };

  const handleAddOption = () => {
    const currentOptions = watchedValues.options || [];
    const lastOption = currentOptions[currentOptions.length - 1];
    const newQuantity = lastOption ? Number(lastOption.quantity) + 1 : 1;

    append({
      title: "",
      subtitle: "",
      label: "",
      quantity: String(newQuantity),
      discountType: "None",
      amount: "",
    });
  };

  return (
    <Page
      title="Create Campaign"
      primaryAction={{
        content: "Save",
        onAction: handleSubmit(onSubmit),
      }}
    >
      <Layout>
        <Layout.Section>
          <FormLayout>
            <Card roundedAbove="sm">
              <BlockStack gap="400">
                <Text variant="headingMd" as="h2">
                  General
                </Text>

                <Controller
                  name="campaignName"
                  control={control}
                  rules={{ required: "Campaign Name is required" }}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      label="Campaign"
                      placeholder="Campaign Name"
                      error={errors.campaignName?.message}
                      autoComplete="off"
                    />
                  )}
                />

                <Controller
                  name="title"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      label="Title"
                      placeholder="Title"
                      autoComplete="off"
                    />
                  )}
                />

                <Controller
                  name="description"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      label="Description"
                      placeholder="Description"
                      autoComplete="off"
                    />
                  )}
                />
              </BlockStack>
            </Card>

            <Card padding="0">
              <Box padding="400" borderBlockEndWidth="025" borderColor="border">
                <Text variant="headingMd" as="h2">
                  Volume discount rule
                </Text>
              </Box>

              {fields.map((field, index) => (
                <Box
                  key={field.id}
                  position="relative"
                  padding="500"
                  borderBlockEndWidth="025"
                  borderColor="border"
                >
                  {/* Badge */}
                  <div
                    style={{
                      position: "absolute",
                      left: 0,
                      top: 0,
                      backgroundColor: "#f25537",
                      color: "white",
                      padding: "4px 12px",
                      fontWeight: "700",
                      fontSize: "12px",
                      borderBottomRightRadius: "8px",
                      zIndex: 1,
                    }}
                  >
                    OPTION {index + 1}
                  </div>

                  <BlockStack gap="400">
                    <InlineStack align="end">
                      <Button
                        icon={DeleteIcon}
                        variant="plain"
                        tone="critical"
                        onClick={() => remove(index)}
                        disabled={fields.length === 1} // Prevent deleting last item
                      />
                    </InlineStack>

                    <Grid>
                      <Grid.Cell columnSpan={{ xs: 6, md: 4 }}>
                        <Controller
                          name={`options.${index}.title`}
                          control={control}
                          rules={{ required: "Required" }}
                          render={({ field }) => (
                            <TextField
                              {...field}
                              label="Title"
                              autoComplete="off"
                              error={errors.options?.[index]?.title?.message}
                            />
                          )}
                        />
                      </Grid.Cell>
                      <Grid.Cell columnSpan={{ xs: 6, md: 4 }}>
                        <Controller
                          name={`options.${index}.subtitle`}
                          control={control}
                          render={({ field }) => (
                            <TextField
                              {...field}
                              label="Subtitle"
                              autoComplete="off"
                            />
                          )}
                        />
                      </Grid.Cell>
                      <Grid.Cell columnSpan={{ xs: 6, md: 4 }}>
                        <Controller
                          name={`options.${index}.label`}
                          control={control}
                          render={({ field }) => (
                            <TextField
                              {...field}
                              label="Label"
                              autoComplete="off"
                            />
                          )}
                        />
                      </Grid.Cell>
                    </Grid>

                    <Grid>
                      <Grid.Cell columnSpan={{ xs: 6, md: 4 }}>
                        <Controller
                          name={`options.${index}.quantity`}
                          control={control}
                          rules={{ required: "Quantity is required" }}
                          render={({ field }) => (
                            <TextField
                              {...field}
                              label="Quantity"
                              type="number"
                              autoComplete="off"
                              error={errors.options?.[index]?.quantity?.message}
                            />
                          )}
                        />
                      </Grid.Cell>
                      <Grid.Cell columnSpan={{ xs: 6, md: 4 }}>
                        <Controller
                          name={`options.${index}.discountType`}
                          control={control}
                          render={({ field }) => (
                            <Select
                              {...field}
                              label="Discount type"
                              options={[
                                { label: "None", value: "None" },
                                { label: "% discount", value: "% discount" },
                                { label: "$ discount", value: "$ discount" },
                              ]}
                            />
                          )}
                        />
                      </Grid.Cell>

                      <Grid.Cell columnSpan={{ xs: 6, md: 4 }}>
                        {watch(`options.${index}.discountType`) !== "None" && (
                          <Controller
                            name={`options.${index}.amount`}
                            control={control}
                            rules={{ required: "Amount is required" }}
                            render={({ field }) => (
                              <TextField
                                {...field}
                                label="Amount"
                                type="number"
                                autoComplete="off"
                                error={errors.options?.[index]?.amount?.message}
                                suffix={
                                  watch(`options.${index}.discountType`) ===
                                  "% discount"
                                    ? "%"
                                    : "$"
                                }
                              />
                            )}
                          />
                        )}
                      </Grid.Cell>
                    </Grid>
                  </BlockStack>
                </Box>
              ))}

              <Box padding="500">
                <Button
                  fullWidth
                  variant="primary"
                  icon={PlusIcon}
                  tone="critical"
                  onClick={handleAddOption}
                >
                  Add option
                </Button>
              </Box>
            </Card>
          </FormLayout>
        </Layout.Section>

        {/* RIGHT SIDE: PREVIEW TABLE */}
        <Layout.Section variant="oneThird">
          <PreviewSection data={watchedValues} />
        </Layout.Section>
      </Layout>
    </Page>
  );
}

// --- SUB-COMPONENT: PREVIEW TABLE ---
// We pass the "watched" data directly here
const PreviewSection = ({ data }) => {
  const options = data.options || [];

  const previewRows = options.map((opt) => [
    opt.title || "(No Title)",
    opt.discountType,
    opt.quantity,
    opt.amount && opt.discountType !== "None"
      ? `${opt.amount} ${opt.discountType === "% discount" ? "%" : "$"}`
      : "-",
  ]);

  return (
    <Card>
      <BlockStack gap="400">
        <Box paddingBlockEnd="400">
          <Text variant="headingSm" as="h3">
            Preview
          </Text>
          <BlockStack align="center" gap="200">
            <Text variant="headingMd" as="h2" alignment="center">
              {data.title || "Campaign Title"}
            </Text>
            <div className="w-full text-left">
              <Text as="p" tone="subdued">
                {data.description || "Campaign Description"}
              </Text>
            </div>
          </BlockStack>
        </Box>
        <DataTable
          columnContentTypes={["text", "text", "numeric", "text"]}
          headings={["Title", "Type", "Qty", "Amount"]}
          rows={previewRows}
        />
      </BlockStack>
    </Card>
  );
};
